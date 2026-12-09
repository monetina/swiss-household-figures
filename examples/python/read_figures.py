"""Read a few figures from «Swiss household figures» (Monetina, CC BY 4.0).

In the package folder:      python3 examples/python/read_figures.py
From a copy on the web:     python3 examples/python/read_figures.py https://monetina.ch/daten/swiss-household-figures
                            (or https://raw.githubusercontent.com/monetina/swiss-household-figures/main)
Standard library only, Python 3.8 or later.
"""
import csv
import io
import sys
import urllib.request
from pathlib import Path

BASE = sys.argv[1].rstrip("/") if len(sys.argv) > 1 else str(Path(__file__).resolve().parents[2])


def rows(name):
    """The rows of data/<name>.csv as dictionaries; every value is text, an empty cell is ''."""
    where = BASE + "/data/" + name + ".csv"
    if where.startswith(("https://", "http://")):
        with urllib.request.urlopen(where) as answer:
            text = answer.read().decode("utf-8")
    else:
        text = Path(where).read_text(encoding="utf-8")
    return list(csv.DictReader(io.StringIO(text)))


ADULTS = "Adults 2027"
cantons = [r for r in rows("health-insurance-premiums-2027-by-canton") if r["Code"] != "CH"]
low = min(cantons, key=lambda r: float(r[ADULTS]))
high = max(cantons, key=lambda r: float(r[ADULTS]))
print(f"Health insurance 2027, adults: lowest mean premium {low['Canton']}, CHF {float(low[ADULTS]):.2f} a month; "
      f"highest {high['Canton']}, CHF {float(high[ADULTS]):.2f}")

zurich = next(r for r in rows("pillar-3a-tax-saving-2026-by-canton")
              if r["Code"] == "ZH" and r["Status"] == "single" and int(r["Gross salary (CHF)"]) == 100000)
print(f"Pillar 3a, single, gross salary CHF 100000, Zurich: saves CHF {zurich['Saving (CHF)']} of tax (rank {zurich['Rank']} of 26)")

figure = next(r for r in rows("swiss-figures-2027") if r["Figure"] == "KVG.adultMaxCoinsurance")
print(f"Maximum co-payment for adults (KVG): CHF {figure['Value']} a year")

single = next(r for r in rows("example-budgets-2027") if r["Household code"] == "single")
print(f"Example budget, single person: CHF {single['Total incl. rent (CHF)']} a month including rent")
