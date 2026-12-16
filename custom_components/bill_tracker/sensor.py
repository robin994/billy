"""Sensor platform for Bill Tracker."""
from __future__ import annotations

from homeassistant.components.sensor import SensorDeviceClass, SensorEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.entity_platform import AddConfigEntryEntitiesCallback

from .const import DOMAIN, EVENT_UPDATED, FRONTEND_VERSION
from .manager import BillTrackerManager
from .parser.manager import EVENT_IMPORT_UPDATED, ParserManager
from .parser_api import register_parser_websockets
from .parser_http import register_parser_http


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddConfigEntryEntitiesCallback,
) -> None:
    """Set up the Bill Tracker sensor and the optional parser subsystem."""
    manager: BillTrackerManager = hass.data[DOMAIN][entry.entry_id]
    parser_manager = ParserManager(
        hass,
        manager,
        billy_version=hass.data[DOMAIN].get("version", FRONTEND_VERSION),
        config_entry=entry,
    )
    await parser_manager.async_load()
    await parser_manager.async_start()
    hass.data[DOMAIN]["parser_manager"] = parser_manager
    register_parser_websockets(hass)
    register_parser_http(hass)
    async_add_entities([BillTrackerSensor(manager, parser_manager)])

    # One calculation per update, shared by every account sensor. Accounts can
    # be created after setup (or restored from a backup) without a reload.
    liquidity_entities = {}

    @callback
    def refresh_liquidity(_event=None):
        data = manager.liquidity_projection()
        series = {None: data["total"], **{row["id"]: row for row in data["accounts"]}}
        new_entities = []
        for account_id, row in series.items():
            if account_id not in liquidity_entities:
                entity = BillyLiquiditySensor(manager, account_id)
                liquidity_entities[account_id] = entity
                new_entities.append(entity)
            liquidity_entities[account_id].set_projection(row)
        for account_id, entity in liquidity_entities.items():
            if account_id not in series:
                entity.set_projection(None)
            if entity not in new_entities and getattr(entity, "hass", None) is not None and entity.entity_id:
                entity.async_write_ha_state()
        if new_entities:
            async_add_entities(new_entities)

    entry.async_on_unload(hass.bus.async_listen(EVENT_UPDATED, refresh_liquidity))
    refresh_liquidity()


class BillyLiquiditySensor(SensorEntity):
    """Current cash balance with read-only projected month-end balances."""

    _attr_device_class = SensorDeviceClass.MONETARY
    _attr_icon = "mdi:chart-line"
    _attr_should_poll = False
    _unrecorded_attributes = frozenset({"projection"})

    def __init__(self, manager: BillTrackerManager, account_id: str | None) -> None:
        self.manager = manager
        self.account_id = account_id
        self._attr_unique_id = f"billy_liquidity_account_{account_id}" if account_id is not None else "billy_liquidity_total"
        labels = manager.display_labels
        self._attr_name = (
            labels.get("liquidity_total", "Billy liquidity total") if account_id is None
            else labels.get("liquidity_account", "Billy liquidity account")
        )
        self._attr_available = False

    def set_projection(self, row):
        if row and self.account_id is not None:
            template = self.manager.display_labels.get("liquidity_named", "Billy liquidity {name}")
            self._attr_name = template.format(name=row["name"])
        self._attr_native_value = row["balance"] if row else None
        self._attr_available = self._attr_native_value is not None
        self._attr_extra_state_attributes = {
            "projection": row["projection"] if row else [],
            "min_projected_balance": row["min_projected_balance"] if row else None,
            "min_projected_month": row["min_projected_month"] if row else None,
        }
        if self.account_id is not None:
            self._attr_extra_state_attributes["account_id"] = self.account_id

    @property
    def native_unit_of_measurement(self):
        return self.manager.currency


class BillTrackerSensor(SensorEntity):
    """Expose the current month's bill total as a sensor."""

    _attr_translation_key = "total_bills"
    _attr_unique_id = "bill_tracker_total"
    _attr_device_class = SensorDeviceClass.MONETARY
    _attr_icon = "mdi:receipt-text"

    def __init__(self, manager: BillTrackerManager, parser_manager: ParserManager) -> None:
        self.manager = manager
        self.parser_manager = parser_manager

    async def async_added_to_hass(self) -> None:
        """Subscribe to Bill Tracker updates."""
        self.async_on_remove(self.hass.bus.async_listen(EVENT_UPDATED, self._on_update))
        self.async_on_remove(
            self.hass.bus.async_listen(EVENT_IMPORT_UPDATED, self._on_update)
        )

    async def async_will_remove_from_hass(self) -> None:
        await self.parser_manager.async_stop()
        domain_data = self.hass.data.get(DOMAIN, {})
        if domain_data.get("parser_manager") is self.parser_manager:
            domain_data.pop("parser_manager", None)

    @callback
    def _on_update(self, _event) -> None:
        self.async_write_ha_state()

    @property
    def native_unit_of_measurement(self):
        """Use the currency configured in Home Assistant."""
        return self.manager.currency

    @property
    def native_value(self):
        """Return the current month's total."""
        return self.manager.summary()["current_month"]

    @property
    def extra_state_attributes(self):
        """Expose compact summary data without duplicating the full database in Recorder."""
        summary = self.manager.summary()
        summary["automatic_import_pending"] = len(self.parser_manager.imports_snapshot("pending", 500))
        unpaid = self.manager.current_month_unpaid_bills()
        summary["current_month_unpaid_bills"] = unpaid
        summary["current_month_unpaid_count"] = len(unpaid)
        summary["current_month_unpaid_total"] = round(sum(x["amount"] for x in unpaid), 2)
        return summary
