  // Task 1
  var studentNames1 = []; // empty array using JS literal
  var studentNames2 = new Array(); // empty array using JS object

  // Task 2
  var stringsArray = ["Apple", "Banana", "Mango"];

  // Task 3
  var numbersArray = [1, 2, 3, 4, 5];

  // Task 4
  var booleanArray = [true, false, true];

  // Task 5
  var mixedArray = ["Hello", 42, true];

  // Task 6
  var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
  document.write("<h3>Qualifications:</h3>");
  document.write("<ol>");
  for (var i = 0; i < qualifications.length; i++) {
    document.write("<li>" + qualifications[i] + "</li>");
  }
  document.write("</ol>");

  // Task 7
  var studentNames = ["Michael", "John", "Tony"];
  var studentScores = [320, 230, 480];
  var totalMarks = 500;
  for (var i = 0; i < studentNames.length; i++) {
    var percentage = (studentScores[i] / totalMarks) * 100;
    document.write("Score of " + studentNames[i] + " is " + studentScores[i] + ". Percentage: " + percentage.toFixed(0) + "%<br>");
  }

  // Task 8 - Color array operations
  var colors = ["Red", "Green", "Blue"];
  document.write("<br><br>Initial Colors: " + colors + "<br>");

  // a) Add to beginning
  colors.unshift("Purple");
  document.write("After adding color to beginning: " + colors + "<br>");

  // b) Add to end
  colors.push("Yellow");
  document.write("After adding color to end: " + colors + "<br>");

  // c) Add two more to beginning
  colors.unshift("Pink", "Orange");
  document.write("After adding two more to beginning: " + colors + "<br>");

  // d) Delete first color
  colors.shift();
  document.write("After deleting first color: " + colors + "<br>");

  // e) Delete last color
  colors.pop();
  document.write("After deleting last color: " + colors + "<br>");

  // f) Add color at specific index
  var addIndex = 2;
  var colorToAdd = "Brown";
  colors.splice(addIndex, 0, colorToAdd);
  document.write("After adding '" + colorToAdd + "' at index " + addIndex + ": " + colors + "<br>");

  // g) Remove color(s) from specific index
  var removeIndex = 1;
  var numToRemove = 2;
  colors.splice(removeIndex, numToRemove);
  document.write("After removing " + numToRemove + " color(s) from index " + removeIndex + ": " + colors + "<br>");

  // Task 9 - Store & sort scores
  var studentScores2 = [320, 230, 480, 120];
  document.write("<br><br>Scores of Students: " + studentScores2 + "<br>");
  var sortedScores = [...studentScores2].sort(function(a, b){ return a - b; });
  document.write("Ordered Scores of Students: " + sortedScores + "<br>");

  // Task 10 - Cities list
  var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
  var selectedCities = cities.slice(2, 4);
  document.write("<br><br>Cities list:<br>" + cities.join(", ") + "<br>");
  document.write("Selected cities list:<br>" + selectedCities.join(", ") + "<br>");

  // Task 11 - Join array into string
  var arr = ["This", "is", "my", "cat"];
  document.write("<br><br>Array:<br>" + arr.join(",") + "<br>");
  document.write("String:<br>" + arr.join(" ") + "<br>");

  // Task 12 - FIFO queue
  var fifoArray = [];
  fifoArray.push("Keyboard");
  fifoArray.push("Mouse");
  fifoArray.push("Printer");
  fifoArray.push("Monitor");
  document.write("<br><br>Devices:<br>" + fifoArray + "<br>");
  document.write("Out:<br>" + fifoArray.shift() + "<br>");
  document.write("Out:<br>" + fifoArray.shift() + "<br>");
  document.write("Out:<br>" + fifoArray.shift() + "<br>");
  document.write("Out:<br>" + fifoArray.shift() + "<br>");
  // Task 1
  var studentNames1 = []; // literal notation
  var studentNames2 = new Array(); // object notation

  // Task 2
  var stringsArray = ["Apple", "Banana", "Mango"];

  // Task 3
  var numbersArray = [10, 20, 30, 40];

  // Task 4
  var booleanArray = [true, false, true];

  // Task 5
  var mixedArray = ["Hello", 42, true, null];

  // Task 6
  var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
  document.write("<h3>Qualifications:</h3><ol>");
  for (var i = 0; i < qualifications.length; i++) {
    document.write("<li>" + qualifications[i] + "</li>");
  }
  document.write("</ol>");

  // Task 7
  var studentNames = ["Michael", "John", "Tony"];
  var studentScores = [320, 230, 480];
  var totalMarks = 500;

  document.write("<h3>Student Scores & Percentages:</h3>");
  for (var i = 0; i < studentNames.length; i++) {
    var percentage = (studentScores[i] / totalMarks) * 100;
    document.write("Score of " + studentNames[i] + " is " + studentScores[i] + ". Percentage: " + percentage.toFixed(0) + "%<br>");
  }

  // Task 8 - Color Array Manipulation
  var colors = ["Red", "Green", "Blue"];
  document.write("<h3>Initial Colors:</h3>" + colors.join(", ") + "<br>");

  // a) Add to beginning
  colors.unshift("Purple");
  document.write("After adding to beginning: " + colors.join(", ") + "<br>");

  // b) Add to end
  colors.push("Yellow");
  document.write("After adding to end: " + colors.join(", ") + "<br>");

  // c) Add 2 to beginning
  colors.unshift("Pink", "Orange");
  document.write("After adding two more to beginning: " + colors.join(", ") + "<br>");

  // d) Delete first
  colors.shift();
  document.write("After deleting first color: " + colors.join(", ") + "<br>");

  // e) Delete last
  colors.pop();
  document.write("After deleting last color: " + colors.join(", ") + "<br>");

  // f) Add at specific index
  var indexToAdd = 2;
  colors.splice(indexToAdd, 0, "Brown");
  document.write("After adding 'Brown' at index 2: " + colors.join(", ") + "<br>");

  // g) Remove specific number of colors from index
  var removeIndex = 1;
  var removeCount = 2;
  colors.splice(removeIndex, removeCount);
  document.write("After removing 2 colors from index 1: " + colors.join(", ") + "<br>");

  // Task 9 - Sorting Scores
  var scores = [320, 230, 480, 120];
  document.write("<h3>Scores of Students:</h3>" + scores.join(", ") + "<br>");
  scores.sort(function(a, b){ return a - b; });
  document.write("Ordered Scores of Students: " + scores.join(", ") + "<br>");

  // Task 10 - Cities Array
  var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
  var selectedCities = cities.slice(2, 4);
  document.write("<h3>Cities List:</h3>" + cities.join(", ") + "<br>");
  document.write("Selected Cities List: " + selectedCities.join(", ") + "<br>");

  // Task 11 - Join Array to String
  var arr = ["This", "is", "my", "cat"];
  document.write("<h3>Array:</h3>" + arr.join(",") + "<br>");
  var joinedString = arr.join(" ");
  document.write("String:<br>" + joinedString + "<br>");

  // Task 12 - FIFO (Queue)
  var devices = [];
  devices.push("Keyboard");
  devices.push("Mouse");
  devices.push("Printer");
  devices.push("Monitor");

  document.write("<h3>Devices:</h3>" + devices.join(", ") + "<br>");
  document.write("Out:<br>" + devices.shift() + "<br>");
  document.write("Out:<br>" + devices.shift() + "<br>");
  document.write("Out:<br>" + devices.shift() + "<br>");
  document.write("Out:<br>" + devices.shift() + "<br>");

  // Task 13 - LIFO (Stack)
  var lifoDevices = [];
  lifoDevices.push("Keyboard");
  lifoDevices.push("Mouse");
  lifoDevices.push("Printer");
  lifoDevices.push("Monitor");

  document.write("<h3>Devices (LIFO):</h3>" + lifoDevices.join(", ") + "<br>");
  document.write("Out:<br>" + lifoDevices.pop() + "<br>");
  document.write("Out:<br>" + lifoDevices.pop() + "<br>");
  document.write("Out:<br>" + lifoDevices.pop() + "<br>");
  document.write("Out:<br>" + lifoDevices.pop() + "<br>");

