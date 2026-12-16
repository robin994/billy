from pathlib import Path
import sys

import yaml

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "custom_components" / "bill_tracker"))

from parser.engine import ParserEngine  # noqa: E402
from parser.models import DocumentBundle, MailEnvelope  # noqa: E402
from parser.validator import validate_parser  # noqa: E402


def test_turkish_invoice_dates_and_decimal_separators():
    engine = ParserEngine()
    assert engine._date("15 Ağustos 2026", "tr_TR", None) == "2026-08-15"
    assert engine._date("2 Şub. 26", "tr-TR", None) == "2026-02-02"
    assert engine._decimal("1.234,56 TL", "tr_TR") == 1234.56
    assert engine._decimal("₺ 1.234", "tr-TR") == 1234
    assert engine._decimal("1.234", "en") == 1.234


def _parser():
    return yaml.safe_load(
        """
schema: 1
id: test.utility.electricity
version: 1
metadata:
  name: Test utility
  country: IT
  language: it
  provider: Test Utility
  bill_type: electricity
  min_billy_version: 0.6.0
prefilter:
  email:
    from: [billing@example.test]
detection:
  threshold: 50
  rules:
    - source: email.from
      equals: billing@example.test
      weight: 50
documents:
  email:
    enabled: true
fields:
  amount:
    required: true
    candidates:
      - source: email
        regex: 'Totale: (?P<value>[0-9.,]+) EUR'
    transform:
      type: decimal
      locale: it_IT
  period:
    required: true
    outputs: [period_start, period_end]
    candidates:
      - source: email
        regex: 'Periodo: (?P<start>\\d{2} [a-z]+) - (?P<end>\\d{2} [a-z]+ \\d{4})'
    transform:
      type: date_range
      locale: it_IT
      infer_missing_year: true
"""
    )


def test_metadata_prefilter_and_date_range():
    parser = _parser()
    validate_parser(parser)
    envelope = MailEnvelope(
        entry_id="entry",
        uid="1",
        sender="Test Utility <billing@example.test>",
        subject="Bolletta",
    )
    documents = DocumentBundle(
        email="Totale: 123,45 EUR\nPeriodo: 01 luglio - 31 luglio 2026"
    )
    engine = ParserEngine()
    assert engine.prefilter(parser, envelope)
    assert engine.detect(parser, envelope, documents) == (True, 50, 50)
    data = engine.parse(parser, envelope, documents)["data"]
    assert data["amount"] == 123.45
    assert data["period_start"] == "2026-07-01"
    assert data["period_end"] == "2026-07-31"


def test_wrong_sender_does_not_pass_prefilter():
    parser = _parser()
    envelope = MailEnvelope(
        entry_id="entry",
        uid="2",
        sender="someone@example.test",
        subject="Bolletta",
    )
    assert not ParserEngine().prefilter(parser, envelope)


def test_italian_abbreviated_month_date_range():
    parser = _parser()
    parser["fields"]["period"]["candidates"][0]["regex"] = (
        r"Periodo: (?P<start>\d{2} [a-z]{3} \d{2}) - "
        r"(?P<end>\d{2} [a-z]{3} \d{2})"
    )
    envelope = MailEnvelope(
        entry_id="entry",
        uid="3",
        sender="billing@example.test",
        subject="Bolletta",
    )
    documents = DocumentBundle(
        email="Totale: 25,90 EUR\nPeriodo: 01 lug 26 - 31 lug 26"
    )
    data = ParserEngine().parse(parser, envelope, documents)["data"]
    assert data["period_start"] == "2026-07-01"
    assert data["period_end"] == "2026-07-31"
