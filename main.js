// Waiting until document has loaded
window.onload = () => {

  // YOUR CODE GOES HERE
  console.log("YOUR CODE GOES HERE");

  // Load the data set from the assets folder:
  const width = 700;
  const height = 400;

  const margin = {
    top: 20,
    right: 200,
    bottom: 100,
    left: 100
  };
  d3.csv("cars.csv", d => ({
    nombre: d.Name,
    tipo: d.Type
  })).then(data => {


    data = data.slice(0,50);
    console.log(data);
    const svg = d3.select("#chart")
    .append("svg")
    .attr("width",width)
    .attr("height",height);

    const x = d3.scaleBand()
    .domain(data.map(d => d.nombre))
    .range([margin.left, width - margin.right])
    .padding(1);

    const y = d3.scaleBand()
    .domain(data.map(d => d.tipo))
    .range([height - margin.bottom, margin.top]);

    svg.append("g")
    .attr("transform", `translate(0,${height - margin.bottom})`)
    .call(
      d3.axisBottom(x)
      .tickValues(
        x.domain().filter((d,i)=>i%10===0)
      )
    )
    .selectAll("text")
    .attr("transform", "rotate(-45)")
    .style("text-anchor", "end");
    ;

    // Add the y-axis.
    svg.append("g")
    .attr("transform", `translate(${margin.left},0)`)
    .call(d3.axisLeft(y));


  }).catch(error => {
    console.error("Error al cargar el CSV:", error);
  });

};
