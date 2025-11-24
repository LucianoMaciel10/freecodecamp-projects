let dataCountys
let dataEducation
const colors = ['#C7E9C0', '#A1D99B', '#74C476', '#238B45', '#006D2C']

Promise.all([
  fetch("https://cdn.freecodecamp.org/testable-projects-fcc/data/choropleth_map/counties.json")
    .then((res) => {
      if (!res.ok) {
        throw new Error("Error fetching counties data");
      }
      return res.json();
    }),
  fetch("https://cdn.freecodecamp.org/testable-projects-fcc/data/choropleth_map/for_user_education.json")
    .then((res) => {
      if (!res.ok) {
        throw new Error("Error fetching education data");
      }
      return res.json();
    }),
])
  .then(([countiesData, educationData]) => {
    dataCountys = topojson.feature(countiesData, countiesData.objects.counties).features
    dataEducation = educationData;
    drawMap(dataCountys, dataEducation)
    console.log(dataCountys, dataEducation);
  })
  .catch((error) => {
    console.error("Error fetching data:", error);
  });

const drawMap = (dataCountys, dataEducation) => {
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

  const svg = d3
    .select("svg")
    .attr("viewBox", `0 0 945 610`)

  svg.selectAll('path')
    .data(dataCountys)
    .enter()
    .append('path')
    .attr('d', d3.geoPath())
    .attr('class', 'county')
    .attr('data-fips', d => d.id)
    .attr('data-education', d => dataEducation.find(data => data.fips === d.id).bachelorsOrHigher)
    .attr('fill', (d) => {  
      const itemEducation = dataEducation.find(data => data.fips === d.id).bachelorsOrHigher

      if (itemEducation <= 10) {
        return colors[0];
      } else if (itemEducation <= 20) {
        return colors[1];
      } else if (itemEducation <= 30) {
        return colors[2]
      } else if (itemEducation <= 40) {
        return colors[3]
      } else if (itemEducation > 40) {
        return colors[4]
      }
    })
    .on('mouseover', (event, d) => {
      const itemEducation = dataEducation.find(data => data.fips === d.id)
      const percentageEducation = itemEducation.bachelorsOrHigher
      const county = itemEducation.area_name

      tooltip
        .style("opacity", 1)
        .html(`<strong>County:</strong> ${county}<br><strong>Percentage:</strong> ${percentageEducation}%`)
        .attr("data-education", percentageEducation)
        .style("left", event.pageX + 10 + "px")
        .style("top", event.pageY - 25 + "px");
    })
    .on('mousemove', (event) => {
      tooltip
        .style("left", event.pageX + 10 + "px")
        .style("top", event.pageY - 25 + "px");
    })
    .on('mouseout', () => {
      tooltip.style("opacity", 0);
    })
}

const xLegend = d3
  .scaleBand()
  .domain([0, 10, 20, 30, 40])
  .range([0, 200])

const xLegendAxis = d3.axisBottom(xLegend)

const legend = d3
  .select('#legend')
  .attr("viewBox", `10 -5 350 1`)
  .call(xLegendAxis)

legend
  .selectAll('rect')
  .data(colors)
  .enter()
  .append('rect')
  .style('height','20px')
  .style('width','40px')
  .attr('x', (_, i) => xLegend(i * 10) + 20)
  .attr('y', -20)
  .attr('fill', d => d)

