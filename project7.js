function trafficLight(color) {
  color = color.toLowerCase();

  if (color === "red") return "STOP";
  else if (color === "yellow") return "READY";
  else if (color === "green") return "GO";
  else return "Invalid color";
}

let color = prompt("Enter a traffic light color:");
alert(trafficLight(color));