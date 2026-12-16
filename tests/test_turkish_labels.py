"""Turkish forms and runtime labels, without a Home Assistant installation."""
import json
from pathlib import Path
import re
import runpy
import unittest


COMPONENT = Path(__file__).resolve().parents[1] / "custom_components" / "bill_tracker"
labels = runpy.run_path(str(COMPONENT / "localization.py"))


class TurkishLabelsTest(unittest.TestCase):
    def test_forms_match_keys_and_placeholders(self):
        def signature(node):
            if isinstance(node, dict):
                return {key: signature(value) for key, value in node.items()}
            self.assertTrue(node.strip())
            return sorted(re.findall(r"\{\w+\}", node))

        source = json.loads((COMPONENT / "strings.json").read_text(encoding="utf-8"))
        path = COMPONENT / "translations" / "tr.json"
        self.assertTrue(path.is_file())
        tr = json.loads(path.read_text(encoding="utf-8"))
        self.assertEqual(signature(tr), signature(source))
        self.assertEqual(tr["options"]["step"]["add_payer"]["title"], "Ödeyen ekle")

    def test_runtime_labels(self):
        for locale in ("tr", "tr-TR", " TR_tr "):
            self.assertEqual(labels["normalize_language"](locale), "tr")
        self.assertEqual(labels["normalize_language"]("xx"), "en")
        for table in ("CONFIG_LABELS", "CATEGORY_LABELS", "REPORT_LABELS"):
            self.assertEqual(labels[table]["tr"].keys(), labels[table]["en"].keys())
        self.assertEqual(labels["config_label"]("tr", "edit"), "Düzenle")
        self.assertEqual(labels["config_label"]("tr", "approve"), "İçe aktar")
        self.assertEqual(labels["interval_label"]("tr-TR", 1), "Aylık")
        self.assertEqual(labels["report_labels"]("tr_TR")["due_date"], "Son ödeme tarihi")

    def test_backend_display_labels(self):
        tr = labels["backend_labels"]("tr-TR")
        self.assertEqual(tr["bill"], "Fatura")
        self.assertEqual(tr["liquidity_named"].format(name="Ev"), "Billy likiditesi: Ev")

    def test_only_default_categories_are_translated(self):
        category = {"id": "electricity", "name": "Elettricità"}
        self.assertEqual(labels["category_label"]("tr", category), "Elektrik")
        category["name"] = "Yazlık"
        self.assertEqual(labels["category_label"]("tr", category), "Yazlık")


if __name__ == "__main__":
    unittest.main()
