let kickstarterData

const colors = [
  "#FF8A80", // Vibrant Pastel Red
  "#FFAB91", // Vibrant Pastel Coral
  "#FFD180", // Vibrant Pastel Orange
  "#FFFF8D", // Vibrant Pastel Yellow
  "#B9F6CA", // Vibrant Pastel Mint Green
  "#A7FFEB", // Vibrant Pastel Aqua
  "#80D8FF", // Vibrant Pastel Sky Blue
  "#82B1FF", // Vibrant Pastel Blue
  "#B388FF", // Vibrant Pastel Purple
  "#EA80FC", // Vibrant Pastel Magenta
  "#FF80AB", // Vibrant Pastel Pink
  "#FF9E80", // Vibrant Pastel Peach
  "#FFC947", // Vibrant Pastel Amber
  "#FFD54F", // Vibrant Pastel Gold
  "#CFD8DC", // Vibrant Pastel Steel Blue
  "#90CAF9", // Vibrant Pastel Light Blue
  "#80CBC4", // Vibrant Pastel Teal
  "#F8BBD0", // Vibrant Pastel Rosy Pink
  "#C5E1A5", // Vibrant Pastel Light Green
];


const categories = [
  "Product Design",
  "Tabletop Games",
  "Video Games",
  "Technology",
  "Hardware",
  "Sound",
  "Gaming Hardware",
  "Narrative Film",
  "3D Printing",
  "Television",
  "Web",
  "Wearables",
  "Food",
  "Games",
  "Sculpture",
  "Apparel",
  "Art",
  "Gadgets",
  "Drinks"
];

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

const categoryColorMap = [];

categories.forEach((category, index) => {
  categoryColorMap.push([category, colors[index]])
});

const container = document.querySelector('.map')
const svg = d3.select('.map')
const legend = d3.select('#legend')

const drawTreeMap = () => {
  svg.selectAll('*').remove()

  const width = container.clientWidth
  const height = container.clientHeight

  svg.attr('viewBox',`0 0 ${width} 700`)
  legend.attr('viewBox',`-140 0 1000 150`)

  let hierarchy = d3.
    hierarchy(kickstarterData, node => node.children)
    .sum(node => node.value)
    .sort((node1, node2) => node2.value - node1.value)

  let createTreeMap = d3
    .treemap()
    .size([width, height])

  createTreeMap(hierarchy)

  const productsTiles = hierarchy.leaves()

  const block = svg
    .selectAll('g')
    .data(productsTiles)
    .enter()
    .append('g')
    .attr('transform', (product) => `translate(${product.x0}, ${product.y0})`)
    
  block.append('rect')
    .attr('class','tile')
    .attr('fill', (product) => {
      const category = product.data.category
      const color = categoryColorMap.find(elem => elem[0] === category)[1]
      return color
    })
    .attr('data-name', d => d.data.name)
    .attr('data-category', d => d.data.category)
    .attr('data-value', d => d.data.value)
    .attr('width', (product) => product.x1 - product.x0)
    .attr('height', (product) => product.y1 - product.y0)
    .on('mouseover', (event, product) => {
      tooltip
        .style("opacity", 1)
        .html(`<strong>Name:</strong> ${product.data.name}<br><strong>Category:</strong> ${product.data.category}<br><strong>Value:</strong> ${product.data.value}<br>`)
        .attr("data-value", product.data.value)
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
}

d3.json('https://cdn.freecodecamp.org/testable-projects-fcc/data/tree_map/kickstarter-funding-data.json')
  .then((data, error) => {
    if (error) {
      throw new Error(`Error fetching data: ${error}`)
    } else {
      kickstarterData = data
      drawTreeMap()
    }
  })

window.addEventListener('resize', drawTreeMap)
