
// SPARCS Healthcare Analytics
// Interactive Dashboard Engine
// Developer: Dennis V. Naingue
// Version: 1.0 - Development Prototype

const demoData = [
    { year: 2019, discharges: 22000, costs: 396000000, charges: 980000000, los: 5.2 },
    { year: 2020, discharges: 19000, costs: 380000000, charges: 960000000, los: 5.8 },
    { year: 2021, discharges: 20500, costs: 451000000, charges: 1100000000, los: 5.6 },
    { year: 2022, discharges: 21500, costs: 494500000, charges: 1200000000, los: 5.4 },
    { year: 2023, discharges: 22500, costs: 562500000, charges: 1350000000, los: 5.3 },
    { year: 2024, discharges: 21000, costs: 546000000, charges: 1400000000, los: 5.2 }
];

// Formatting utilities

function formatNumber(value) {
    return Number(value).toLocaleString("en-US");
}

function formatCurrency(value) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        notation: "compact",
        maximumFractionDigits: 2
    }).format(value);
}

// Year filter

function getFilteredData() {
    const year = document.getElementById("yearFilter").value;

    return year === "All"
        ? demoData
        : demoData.filter(row => row.year === Number(year));
}

// Calculate dynamic KPIs

function calculateKPIs(data) {
    const discharges = data.reduce(
        (sum, row) => sum + row.discharges, 0
    );

    const costs = data.reduce(
        (sum, row) => sum + row.costs, 0
    );

    const charges = data.reduce(
        (sum, row) => sum + row.charges, 0
    );

    const weightedLOS = data.reduce(
        (sum, row) => sum + row.los * row.discharges, 0
    );

    return {
        discharges,
        costs,
        charges,
        averageCost: discharges ? costs / discharges : 0,
        averageLOS: discharges ? weightedLOS / discharges : 0
    };
}

// Render executive KPI cards

function renderKPIs(data) {
    const kpi = calculateKPIs(data);

    const metrics = [
        ["Total Discharges", formatNumber(kpi.discharges)],
        ["Total Charges", formatCurrency(kpi.charges)],
        ["Total Costs", formatCurrency(kpi.costs)],
        ["Average Cost per Discharge", formatCurrency(kpi.averageCost)],
        ["Average Length of Stay", kpi.averageLOS.toFixed(2) + " days"]
    ];

    document.getElementById("cards").innerHTML =
        metrics.map(([label, value]) => `
            <div class="card">
                <p>${label}</p>
                <h2>${value}</h2>
                <small>Synthetic demonstration data</small>
            </div>
        `).join("");
}

// Shared chart configuration

const chartConfig = {
    responsive: true,
    displaylogo: false
};

const chartLayout = {
    paper_bgcolor: "#ffffff",
    plot_bgcolor: "#ffffff",
    font: {
        family: "Arial, sans-serif",
        color: "#253047"
    },
    margin: { t: 65, r: 25, b: 55, l: 85 },
    autosize: true,
    height: 350
};

// Annual discharge trend

function renderDischargeChart(data) {
    Plotly.react("dischargeChart", [{
        x: data.map(row => String(row.year)),
        y: data.map(row => row.discharges),
        type: "scatter",
        mode: "lines+markers",
        line: {
            color: "#B43A40",
            width: 3
        },
        marker: { size: 9 },
        hovertemplate: "%{x}<br>%{y:,} discharges<extra></extra>"
    }], {
        ...chartLayout,
        title: "Annual Discharge Trends (Demo)",
        xaxis: { type: "category", title: "Year" },
        yaxis: { title: "Discharges", tickformat: "," }
    }, chartConfig);
}

// Annual healthcare financial trends

function renderFinancialChart(data) {
    Plotly.react("financialChart", [
        {
            x: data.map(row => String(row.year)),
            y: data.map(row => row.charges),
            name: "Total Charges",
            type: "bar",
            marker: { color: "#800020" }
        },
        {
            x: data.map(row => String(row.year)),
            y: data.map(row => row.costs),
            name: "Total Costs",
            type: "bar",
            marker: { color: "#008F78" }
        }
    ], {
        ...chartLayout,
        title: "Healthcare Charges vs Costs (Demo)",
        barmode: "group",
        xaxis: { type: "category" },
        yaxis: { tickprefix: "$", tickformat: "~s" },
        legend: { orientation: "h", y: -0.2 }
    }, chartConfig);
}

// Average cost trend

function renderCostChart(data) {
    Plotly.react("costChart", [{
        x: data.map(row => String(row.year)),
        y: data.map(row => row.costs / row.discharges),
        type: "scatter",
        mode: "lines+markers",
        line: {
            color: "#B43A40",
            width: 3
        },
        marker: { size: 9 },
        hovertemplate: "%{x}<br>$%{y:,.2f}<extra></extra>"
    }], {
        ...chartLayout,
        title: "Average Cost per Discharge (Demo)",
        xaxis: { type: "category" },
        yaxis: { tickprefix: "$", tickformat: "," }
    }, chartConfig);
}

// Length of stay trend

function renderLOSChart(data) {
    Plotly.react("losChart", [{
        x: data.map(row => String(row.year)),
        y: data.map(row => row.los),
        type: "bar",
        marker: { color: "#008F78" },
        hovertemplate: "%{x}<br>%{y:.2f} days<extra></extra>"
    }], {
        ...chartLayout,
        title: "Average Length of Stay (Demo)",
        xaxis: { type: "category" },
        yaxis: { title: "Days", rangemode: "tozero" }
    }, chartConfig);
}

// Master dashboard refresh

function updateDashboard() {
    const data = getFilteredData();

    renderKPIs(data);
    renderDischargeChart(data);
    renderFinancialChart(data);
    renderCostChart(data);
    renderLOSChart(data);
}



// ==================================================
// PAGE 2 - SEVERITY & OUTCOMES
// Synthetic demonstration data only
// ==================================================

const clinicalDemo = [
    { year: 2019, discharges: 22000, deaths: 440, severity: [8000, 7000, 5000, 2000], risk: [12000, 5000, 3500, 1500] },
    { year: 2020, discharges: 19000, deaths: 570, severity: [6000, 6000, 4500, 2500], risk: [9000, 5000, 3000, 2000] },
    { year: 2021, discharges: 20500, deaths: 533, severity: [6500, 6500, 5000, 2500], risk: [10000, 5000, 3500, 2000] },
    { year: 2022, discharges: 21500, deaths: 516, severity: [7500, 7000, 4500, 2500], risk: [11000, 5500, 3500, 1500] },
    { year: 2023, discharges: 22500, deaths: 495, severity: [8000, 7500, 4500, 2500], risk: [12000, 5500, 3500, 1500] },
    { year: 2024, discharges: 21000, deaths: 420, severity: [7500, 7000, 4500, 2000], risk: [11000, 5000, 3500, 1500] }
];

const clinicalLevels = [
    "Minor", "Moderate", "Major", "Extreme"
];

const clinicalColors = [
    "#008F78", "#E4B45E", "#E67E22", "#800020"
];

function getClinicalData() {
    const year = document.getElementById("yearFilter").value;

    return year === "All"
        ? clinicalDemo
        : clinicalDemo.filter(row => row.year === Number(year));
}

function calculateClinicalKPIs(data) {

    const discharges = data.reduce(
        (sum, row) => sum + row.discharges, 0
    );

    const deaths = data.reduce(
        (sum, row) => sum + row.deaths, 0
    );

    const highSeverity = data.reduce(
        (sum, row) => sum + row.severity[2] + row.severity[3], 0
    );

    const highRisk = data.reduce(
        (sum, row) => sum + row.risk[2] + row.risk[3], 0
    );

    return {
        discharges,
        deaths,
        mortalityRate: discharges ? deaths / discharges : 0,
        highSeverityRate: discharges ? highSeverity / discharges : 0,
        highRiskRate: discharges ? highRisk / discharges : 0
    };
}

function formatPercent(value) {
    return (value * 100).toFixed(2) + "%";
}

function renderClinicalKPIs(data) {

    const kpi = calculateClinicalKPIs(data);

    const metrics = [
        ["Total Discharges", formatNumber(kpi.discharges)],
        ["Mortality Rate", formatPercent(kpi.mortalityRate)],
        ["High Severity Rate", formatPercent(kpi.highSeverityRate)],
        ["High Mortality Risk Rate", formatPercent(kpi.highRiskRate)],
        ["Total Deaths", formatNumber(kpi.deaths)]
    ];

    document.getElementById("cards").innerHTML =
        metrics.map(([label, value]) => `
            <div class="card">
                <p>${label}</p>
                <h2>${value}</h2>
                <small>Synthetic demonstration data</small>
            </div>
        `).join("");
}

// Annual mortality rate

function renderMortalityTrend(data) {

    Plotly.react("dischargeChart", [{
        x: data.map(row => String(row.year)),
        y: data.map(row => row.deaths / row.discharges),
        type: "scatter",
        mode: "lines+markers",
        line: {
            color: "#B43A40",
            width: 3
        },
        marker: { size: 9 },
        hovertemplate: "%{x}<br>%{y:.2%}<extra></extra>"
    }], {
        ...chartLayout,
        title: "Annual Mortality Rate (Demo)",
        xaxis: { type: "category" },
        yaxis: {
            tickformat: ".1%",
            rangemode: "tozero"
        }
    }, chartConfig);
}

// Clinical severity distribution

function renderSeverityDistribution(data) {

    const values = clinicalLevels.map((level, i) =>
        data.reduce((sum, row) => sum + row.severity[i], 0)
    );

    Plotly.react("financialChart", [{
        labels: clinicalLevels,
        values: values,
        type: "pie",
        hole: 0.55,
        sort: false,
        marker: { colors: clinicalColors },
        textinfo: "percent",
        hovertemplate: "%{label}<br>%{value:,}<br>%{percent}<extra></extra>"
    }], {
        ...chartLayout,
        title: "Severity Distribution (Demo)",
        margin: { t: 60, b: 40, l: 25, r: 25 },
        legend: { orientation: "h" }
    }, chartConfig);
}

// Mortality risk distribution

function renderRiskDistribution(data) {

    const values = clinicalLevels.map((level, i) =>
        data.reduce((sum, row) => sum + row.risk[i], 0)
    );

    Plotly.react("costChart", [{
        labels: clinicalLevels,
        values: values,
        type: "pie",
        hole: 0.55,
        sort: false,
        marker: { colors: clinicalColors },
        textinfo: "percent",
        hovertemplate: "%{label}<br>%{value:,}<br>%{percent}<extra></extra>"
    }], {
        ...chartLayout,
        title: "Mortality Risk Distribution (Demo)",
        margin: { t: 60, b: 40, l: 25, r: 25 },
        legend: { orientation: "h" }
    }, chartConfig);
}

// Top five synthetic diagnostic groups
// Illustrative allocation of synthetic deaths

function renderDiagnosisDeaths(data) {

    const deaths = data.reduce(
        (sum, row) => sum + row.deaths, 0
    );

    const diagnoses = [
        "Sepsis",
        "Heart Failure",
        "Respiratory Failure",
        "Pneumonia",
        "Stroke"
    ];

    const weights = [0.28, 0.21, 0.17, 0.12, 0.08];

    const counts = weights.map(
        weight => Math.round(deaths * weight)
    );

    Plotly.react("losChart", [{
        x: counts,
        y: diagnoses,
        type: "bar",
        orientation: "h",
        marker: { color: "#B43A40" },
        hovertemplate: "%{y}<br>%{x:,} synthetic deaths<extra></extra>"
    }], {
        ...chartLayout,
        title: "Top 5 Diagnostic Groups (Demo)",
        margin: { t: 65, r: 25, b: 50, l: 150 },
        yaxis: { autorange: "reversed" },
        xaxis: {
            title: "Synthetic Deaths",
            rangemode: "tozero"
        }
    }, chartConfig);
}

// Master Page 2 refresh

function updateClinicalDashboard() {

    const data = getClinicalData();

    renderClinicalKPIs(data);
    renderMortalityTrend(data);
    renderSeverityDistribution(data);
    renderRiskDistribution(data);
    renderDiagnosisDeaths(data);
}
