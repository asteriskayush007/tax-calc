// small helper -> empty input ko 0 bana deta hai
const num = (id) => Number(document.getElementById(id).value) || 0;

// slabs (upper limit + rate)
const NEW_SLABS = [
  { upto: 300000, rate: 0 },
  { upto: 600000, rate: 5 },
  { upto: 900000, rate: 10 },
  { upto: 1200000, rate: 15 },
  { upto: 1500000, rate: 20 },
  { upto: Infinity, rate: 30 },
];

const OLD_SLABS = [
  { upto: 250000, rate: 0 },
  { upto: 500000, rate: 5 },
  { upto: 1000000, rate: 20 },
  { upto: Infinity, rate: 30 },
];

// step 1: progressive slab tax (ladder system)
function slabTax(income, slabs) {
  let tax = 0;
  let lastLimit = 0;

  for (const slab of slabs) {
    if (income <= 0) break;

    const portion = Math.min(income, slab.upto - lastLimit);
    tax += (portion * slab.rate) / 100;

    income -= portion;
    lastLimit = slab.upto;
  }
  return tax;
}
function calculateTax() {
  // ---- inputs ----
  const salary = num("salary");
  const other = num("other");
  const deduction = num("deduction");
  const regime = document.getElementById("regime").value;

  // ---- total income ----
  const totalIncome = salary + other;

  // ---- taxable income ----
  let taxableIncome;
  if (regime === "new") {
    taxableIncome = Math.max(totalIncome - 50000, 0); // standard deduction
  } else {
    taxableIncome = Math.max(totalIncome - deduction, 0);
  }

  // ---- slab tax ----
  const slabs = regime === "new" ? NEW_SLABS : OLD_SLABS;
  let tax = slabTax(taxableIncome, slabs);

  // ---- rebate (only new regime <=7L) ----
  let rebate = 0;
  if (regime === "new" && taxableIncome <= 700000) {
    rebate = tax;
    tax = 0;
  }

  // ---- cess 4% ----
  const cess = tax * 0.04;
  const finalTax = tax + cess;

  // ---- output ----
  document.getElementById("output").innerHTML = `
      Total Income: ₹${totalIncome.toFixed(0)}<br>
      Taxable Income: ₹${taxableIncome.toFixed(0)}<br>
      Tax Before Rebate: ₹${(tax + rebate).toFixed(0)}<br>
      Rebate: ₹${rebate.toFixed(0)}<br>
      Cess (4%): ₹${cess.toFixed(0)}<br>
    <b>Final Tax Payable: ₹${finalTax.toFixed(0)}</b>`;
}
