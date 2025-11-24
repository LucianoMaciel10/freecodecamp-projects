fetch('https://raw.githubusercontent.com/freeCodeCamp/ProjectReferenceData/master/cyclist-data.json')
  .then(res => {
    if (!res.ok) {
      throw new Error('Error fetching data')
    }
    return res.json()
  }).then(data => {
    const padding = 50
    const container = document.querySelector(".container");
    const years = data.map((d) => d.Year)
    const times = data.map((d) => { 
      const timeParts = d.Time.split(':')
      return timeParts[0] + timeParts[1]
    })
    const svg = d3.select('svg')
    console.log(data);
    const dataset = []

    for (let i = 0; i < years.length; i++) {
      const data = [years[i], Number(times[i])]
      dataset.push(data)
    }

    function convertToTimeObject(timeString) {
      const [minutes, seconds] = timeString.split(":").map(Number); 
      const date = new Date(0);
      date.setMinutes(minutes); 
      date.setSeconds(seconds); 
      return date;
    }
    
    const displaySvg = () => {      
      svg.selectAll("*").remove();

      const containerWidth = container.clientWidth;
      const containerHeight = container.clientHeight;

      const margin = {top: 0, right: 160, bottom: 140, left: -140}
      const width = containerWidth - margin.left - margin.right;
      const height = containerHeight - margin.top - margin.bottom;
      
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
      
      const x = d3.scaleLinear()
                  .domain([d3.min(years), d3.max(years)])
                  .range([padding, width - padding])
                  .nice()
      
      const y = d3.scaleLinear()
                  .domain([Number(d3.max(times)), Number(d3.min(times))])
                  .range([height - padding, padding])
      
      const xAxis = d3.axisBottom(x).tickFormat((d) => d.toString())
      const yAxis = d3.axisLeft(y).ticks(8).tickFormat((d) => {
        const num = d.toString()
        return num[0] + num[1] + ':' + num[2] + num[3]
      })

      svg.attr('width', '100%')
        .attr('height', '85%')

      svg.append('g')
        .attr('id','x-axis')
        .attr("transform", `translate(0,${height - padding})`)
        .call(xAxis)
        .selectAll("text") 
        .style("font-size", "16px")
        .style("font-weight", "bold")
      
      svg.append('g')
        .attr('id','y-axis')
        .attr("transform", `translate(${padding},0)`)
        .call(yAxis)
        .selectAll("text") 
        .style("font-size", "16px")
        .style("font-weight", "bold")

      svg.selectAll('circle')
        .data(dataset)
        .enter()
        .append('circle')
        .attr('cx',(d) => x((d[0])))
        .attr('cy',(d) => y(d[1]))
        .attr('r',5)
        .attr('class','dot')
        .attr('data-xvalue',(d) => d[0])
        .attr('data-yvalue',(d) => {
          const num = d[1].toString()
          return convertToTimeObject(num[0] + num[1] + ':' + num[2] + num[3])
        })
        .on("mouseover", (event, d) => {
          let time = d[1].toString()
          time = time[0] + time[1] + ':' + time[2] + time[3]

          tooltip
            .attr('data-year', d[0])
            .style("opacity", 1)
            .html(`<strong>Year:</strong> ${d[0]}<br><strong>Time:</strong> ${time}`)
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
    }

    displaySvg()

    window.addEventListener('resize', displaySvg)
  })