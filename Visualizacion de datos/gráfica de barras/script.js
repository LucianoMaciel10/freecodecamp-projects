fetch("https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/GDP-data.json")
  .then((res) => {
    if (!res.ok) {
      throw new Error("Error fetching data");
    }
    return res.json();
  })
  .then((data) => {
    const reqData = data.data;

    const container = document.querySelector(".container");
    const svg = d3.select("svg");

    const drawChart = () => {
      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;

      svg.selectAll("*").remove();

      const margin = { top: 20, right: 70, bottom: 120, left: 50 };
      const width = containerWidth - margin.left - margin.right;
      const height = containerHeight - margin.top - margin.bottom;

      const parseDate = d3.timeParse("%Y-%m-%d");
      const dates = reqData.map((d) => parseDate(d[0]));
      const x = d3
        .scaleTime()
        .domain(d3.extent(dates))
        .range([0, width]);

      const y = d3
        .scaleLinear()
        .domain([0, d3.max(reqData, (d) => d[1])])
        .range([height, 0]);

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

      svg.selectAll("rect")
        .data(reqData)
        .enter()
        .append("rect")
        .attr("class", "bar")
        .attr("fill", "rgb(64, 175, 157)")
        .attr("x", (d) => x(parseDate(d[0])))
        .attr("y", (d) => y(d[1]))
        .attr("width", width / reqData.length - 1)
        .attr("height", (d) => height - y(d[1]))
        .attr("data-date", (d) => d[0])
        .attr("data-gdp", (d) => d[1])
        .attr("transform", `translate(${margin.left},${margin.top})`)
        .on("mouseover", (event, d) => {
          tooltip
            .style("opacity", 1)
            .html(`<strong>Date:</strong> ${d[0]}<br><strong>GDP:</strong> $${d[1]} Billion`)
            .attr("data-date", d[0])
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

      const xAxis = d3.axisBottom(x).ticks(10).tickFormat(d3.timeFormat("%Y"));
      const yAxis = d3.axisLeft(y);

      svg.append("g")
        .attr("id", "x-axis")
        .attr("transform", `translate(${margin.left},${height + margin.top})`)
        .call(xAxis);

      svg.append("g")
        .attr("id", "y-axis")
        .attr("transform", `translate(${margin.left},${margin.top})`)
        .call(yAxis);
    };

    drawChart();
    window.addEventListener("resize", drawChart);
  });
