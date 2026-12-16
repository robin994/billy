"""Regression checks for Turkish labels and glyphs without importing HA."""
import importlib
import io
from pathlib import Path
import sys
from types import ModuleType
import unittest
from zipfile import ZipFile

from pypdf import PdfReader


class TurkishExportTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        package = ModuleType('_billy_export_test')
        package.__path__ = [str(Path(__file__).resolve().parents[1] / 'custom_components' / 'bill_tracker')]
        sys.modules[package.__name__] = package
        cls.exporter = importlib.import_module(f'{package.__name__}.exporter')

    def test_pdf_preserves_turkish_letters(self):
        name = 'Işık ŞİŞE (Ğğ) Çözümler'
        payload = self.exporter.recurring_pdf_bytes([{'name': name}], language='tr-TR')
        text = PdfReader(io.BytesIO(payload)).pages[0].extract_text()
        self.assertIn(name, text)

    def test_recurring_headers_and_status(self):
        rows = [{'name': 'İnternet', 'kind': 'subscription', 'reimbursement_status': 'pending'}]
        pdf = self.exporter.recurring_pdf_bytes(rows, language='tr')
        text = PdfReader(io.BytesIO(pdf)).pages[0].extract_text()
        self.assertIn('Abonelik', text)
        self.assertIn('Bekliyor', text)
        xlsx = self.exporter.recurring_xlsx_bytes(rows, language='tr-TR')
        with ZipFile(io.BytesIO(xlsx)) as zf:
            sheet = zf.read('xl/worksheets/sheet1.xml').decode()
            self.assertIn('Tutar', sheet)
            self.assertIn('Abonelik', sheet)
            self.assertIn('İnternet', sheet)
        self.assertIn(b'subscription', self.exporter.recurring_csv_bytes(rows))
