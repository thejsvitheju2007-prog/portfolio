$(function () {
  // Show the current year in the footer
  $("#year").text(new Date().getFullYear());

  // Open and close the menu on mobile
  $("#menuBtn").click(function () {
    $("#menu").toggleClass("open");
  });

  // Greeting based on time (Home page)
  var hour = new Date().getHours();
  if (hour < 12) {
    $("#greeting").text("Good Morning!");
  } else if (hour < 17) {
    $("#greeting").text("Good Afternoon!");
  } else {
    $("#greeting").text("Good Evening!");
  }

  // Print button (Resume page)
  $("#printBtn").click(function () {
    window.print();
  });

  // Calculate age from date of birth (Bio-data page)
  var dob = $("#dob").data("dob");
  if (dob) {
    var birth = new Date(dob);
    var today = new Date();
    var age = today.getFullYear() - birth.getFullYear();
    var month = today.getMonth() - birth.getMonth();
    if (month < 0 || (month === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    $("#age").text(age + " years");
  }
});
