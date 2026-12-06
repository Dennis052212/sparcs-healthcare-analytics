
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
