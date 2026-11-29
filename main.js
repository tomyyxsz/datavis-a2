// Waiting until document has loaded
window.onload = () => {

  // dimensions of the graph
  const width = 1100;
  const height = 750;

  const margin = {
    top: 40,
    right: 180,
    bottom: 80,
    left: 100
  };

  // Load data from cars.csv, map only four attributes: name (when selecting), type (when selecting), length on x axis, retail price on y axis.
  d3.csv("cars.csv", d => ({
    name: d.Name,
    type: d.Type,
    ret_price: d.Retail_Price,
    weight: d.Weight,
    hp: d.Horsepower
  })).then(data => {

    // just to test with less data
    //data = data.slice(0,50);

    // transform from string to number because there was an error when using max
    data.forEach(d => {
      d.hp = Number(d.hp);
      d.ret_price = Number(d.ret_price);
    });

    // creation of graph, connected to the index.html file
    const svg = d3.select("#chart")
    .append("svg")
    .attr("width",width + margin.left + margin.right)
    .attr("height",height + margin.top + margin.bottom);

    console.log(d3.max(data, d=>d.ret_price))
    const x = d3.scaleLinear()
    .domain([0,d3.max(data, d=> d.ret_price)])
    .range([margin.left, width - margin.right])

    const y = d3.scaleLinear()
    .domain([0,d3.max(data, d=>d.weight)])
    .range([height - margin.bottom, margin.top]);

    // We search for the min and max to define the domain of the circle's sizes +- 50 margin.
    console.log (d3.min(data, d=>d.hp))
    console.log (d3.max(data, d=>d.hp))
    const circleSize = d3.scaleSqrt()
    .domain([100,500])
    .range([3,9]) // define radius of the circles, between 3 (small) and 12 (bigger)

    const circleColor = d3.scaleOrdinal()
    .domain(["SUV", "Sedan", "Sports Car", "Wagon", "Minivan"])
    .range(["#5794CC", "#E5B942", "#55A878", "#D96B6B","#9575C5"]);


    // create the circles
    svg.selectAll("circle")
    .data(data)
    .enter()
    .append("circle")
    .attr("cx", d => x(d.ret_price))
    .attr("cy",d => y(d.weight))
    .attr("r",d => circleSize(d.hp))
    .attr("fill", d=> circleColor(d.type))
    .attr("opacity", 0.7)
    .on("click",function(event,d){
      // d recovers the index of the element, not the object itself lol
      d3.selectAll("circle")
      .attr("stroke", "none")
      .attr("stroke-width", 0);

      d3.select(this)
      .attr("stroke", "black")
      .attr("stroke-width", 1);

      d3.select("#info")
      .text(
        "Vehicle: " + data[d].name + "\n" +
        "Type: " + data[d].type + "\n" +
        "Retail Price: " + data[d].ret_price + " €\n" +
        "Weight: " + data[d].weight + " kg\n" +
        "Horsepower: " + data[d].hp + " HP\n"

      );
    });

    // add the x-axis
    svg.append("g")
    .attr("transform", `translate(0,${height - margin.bottom})`)
    .call(d3.axisBottom(x)
      .ticks(10)
    );

    // x-axis label
    svg.append("text")
    .attr("x", width/2)
    .attr("y", height - 40)
    .attr("text-anchor", "middle")
    .text("Retail Price");

    // add the y-axis
    svg.append("g")
    .attr("transform", `translate(${margin.left},0)`)
    .call(d3.axisLeft(y));

    // y-axis label
    svg.append("text")
    .attr("transform", "rotate(-90)")
    .attr("x", -height/2)
    .attr("y", margin.left - 60)
    .attr("text-anchor", "middle")
    .text("Weight");



    // creation of legend
    const legend = svg.append("g")
    .attr("transform", `translate(${width - 130}, 10)`);

    const types = [...new Set(data.map(d => d.type))];
    const legendItem = legend.selectAll(".legend-item")
    .data(types)
    .enter()
    .append("g")
    .attr("class", "legend-item")
    .attr("transform", (d, i) => `translate(0, ${i * 25})`);

    legendItem.append("circle")
    .attr("cx", 0)
    .attr("cy", 0)
    .attr("r", 6)
    .attr("fill", d => circleColor(d));

    legendItem.append("text")
    .attr("x", 12)
    .attr("y", 4)
    .text(d => d)
    .style("font-size", "12px");

  }).catch(error => {
    console.error("Error al cargar el CSV:", error);
  });

};
