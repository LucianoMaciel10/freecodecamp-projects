fetch(
  "https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/global-temperature.json"
)
  .then((res) => {
    if (!res.ok) {
      throw new Error("Error fetching data");
    }
    return res.json();
  })
  .then((data) => {
    const reqData = data.monthlyVariance;
    const container = document.querySelector(".container");
    const padding = 20;
    const paddingLeft = 72;
    const margin = { left: 0, right: 105, top: 0, bottom: 205 };
    const years = reqData.map((data) => data.year);
    const _months = [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ];
    const months = [
      "December",
      "November",
      "October",
      "September",
      "August",
      "July",
      "June",
      "May",
      "April",
      "March",
      "February",
      "January",
    ];
    const colors = [
      "rgb(83, 108, 221)",
      "rgb(145, 179, 224)",
      "rgb(236, 163, 100)",
      "rgb(234, 114, 114)",
    ];
    const svg = d3.select("svg")
    const legend = d3.select('#legend')

    const displaySvg = () => {
      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;

      const width = containerWidth - margin.left - margin.right;
      const height = containerHeight - margin.top - margin.bottom;

      svg.selectAll("*").remove();

      const tooltip = d3
        .select("body")
        .append("div")
        .attr("id", "tooltip")
        .style("position", "absolute")
        .style("background-color", "rgba(0, 0, 0, 0.7)")
        .style("color", "white")
        .style("padding", "5px 10px")
        .style("border-radius", "5px")
        .style("pointer-events", "none")
        .style("opacity", 0);

      const x = d3
        .scaleLinear()
        .domain([d3.min(years), d3.max(years)])
        .range([padding, width - padding]);

      const y = d3
        .scaleBand()
        .domain(months)
        .range([height - padding, padding]);

      const xAxis = d3.axisBottom(x).tickFormat((d) => d.toString());
      const yAxis = d3.axisLeft(y);

      svg
        .append("g")
        .attr("id", "x-axis")
        .attr("transform", `translate(${0 + paddingLeft},${height - padding})`)
        .call(xAxis)
        .selectAll("text")
        .style("font-size", "16px")
        .style("font-weight", "bold");

      svg
        .append("g")
        .attr("id", "y-axis")
        .attr("transform", `translate(${padding + paddingLeft},0)`)
        .call(yAxis)
        .selectAll("text")
        .style("font-size", "16px")
        .style("font-weight", "bold");

      svg
        .selectAll("rect")
        .data(reqData)
        .enter()
        .append("rect")
        .attr("class", "cell")
        .attr("x", (d) => x(d.year))
        .attr("y", (d) => y(_months[d.month - 1]))
        .style("width", "5px")
        .style("height", y.bandwidth())
        .attr("data-month", (d) => d.month - 1)
        .attr("data-year", (d) => d.year)
        .attr("data-temp", (d) => d.variance)
        .attr("transform", `translate(72.5,0)`)
        .attr("fill", (d) => {
          if (d.variance < -1) {
            return colors[0];
          } else if (d.variance >= -1 && d.variance < 0) {
            return colors[1];
          } else if (d.variance >= 0 && d.variance < 1) {
            return colors[2];
          } else if (d.variance >= 1) {
            return colors[3];
          }
        })
        .on("mouseover", (event, d) => {
          tooltip
            .style("opacity", 1)
            .html(`<strong>Year:</strong> ${d.year}<br><strong>Variance:</strong> ${d.variance} `)
            .attr("data-year", d.year)
            .style("left", event.pageX + 10 + "px")
            .style("top", event.pageY - 25 + "px");
        })
        .on("mousemove", (event) => {
          tooltip
            .style("left", event.pageX + 10 + "px")
            .style("top", event.pageY - 25 + "px");
        })
        .on("mouseout", () => {
          tooltip.style("opacity", 0);
        });
        
      const rectWidth = 50;
      const rectHeight = 20;

      legend.selectAll("*").remove();

      legend.style('width', containerWidth)
        
      const xLegend = d3
        .scaleBand()
        .domain([-1, 0, 1, 2]) 
        .range([0, colors.length * rectWidth]); 
  
      const xLegendAxis = d3.axisBottom(xLegend)

      legend
        .append("g")
        .attr("transform", `translate(${width/2.2}, 30)`)
        .call(xLegendAxis)
        .selectAll("text")
        .style("font-size", "16px")
        .style("font-weight", "bold");

      legend
        .selectAll("rect")
        .data(colors)
        .enter()
        .append("rect")
        .attr("fill", (d) => d)
        .attr("width", rectWidth) 
        .attr("height", rectHeight) 
        .attr("x", (_, i) => xLegend([-1, 0, 1, 2][i]) + (width/2.2))
        .attr("y", 10);
    };

    displaySvg();

    window.addEventListener("resize", displaySvg);
  });
