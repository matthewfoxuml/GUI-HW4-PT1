// <!-- 
// File: script.js
// GUI Assignment 4 PT1: Creating a dynamic multiplication table with jquery 
// Matt Fox, UML CS, matthew_fox1@student.uml.edu
// Date: November 25, 2025
// Description: JS for dynamic multiplication table using JQuery Validation -->

$(document).ready(function () {

  function buildTable(rowStart, rowEnd, columnStart, columnEnd) {
    var minRow = Math.min(rowStart, rowEnd);
    var maxRow = Math.max(rowStart, rowEnd);
    var minCol = Math.min(columnStart, columnEnd);
    var maxCol = Math.max(columnStart, columnEnd);

    var $table = $("<table>");
    var $headerRow = $("<tr>");
    $headerRow.append($("<th>"));

    for (var headerValue = minRow; headerValue <= maxRow; headerValue++) {
      $headerRow.append($("<th>").text(headerValue));
    }
    $table.append($headerRow);

    for (var columnValue = minCol; columnValue <= maxCol; columnValue++) {
      var $tr = $("<tr>");
      $tr.append($("<th>").text(columnValue));

      for (var rowValue = minRow; rowValue <= maxRow; rowValue++) {
        $tr.append($("<td>").text(columnValue*rowValue));
      }
      $table.append($tr);
    }
    return $table;
  }

  function getValues() {
    return {
      rowStart: parseInt($("#rowStart").val(), 10),
      rowEnd: parseInt($("#rowEnd").val(), 10),
      columnStart: parseInt($("#columnStart").val(), 10),
      columnEnd: parseInt($("#columnEnd").val(), 10)
    };
  }

  function renderTableIfValid() {
    if (!$("#matrixForm").valid()) return;

    var vals = getValues();
    $("#tableContainer").empty().append(
      buildTable(vals.rowStart, vals.rowEnd, vals.columnStart, vals.columnEnd)
    );
  }


  $.validator.addMethod("intOnly", function (value) {
    return Number.isInteger(Number(value));
  }, "Please enter an integer.");

  $.validator.addMethod("greaterEqualStart", function (value, element, startSelector) {
    return Number(value) >= Number($(startSelector).val());
  }, "End must be ≥ start.");

  $("#matrixForm").validate({
    rules: {
      rowStart: { required: true, intOnly: true, range: [-50, 50] },
      rowEnd:   { required: true, intOnly: true, range: [-50, 50], greaterEqualStart: "#rowStart" },
      columnStart: { required: true, intOnly: true, range: [-50, 50] },
      columnEnd:   { required: true, intOnly: true, range: [-50, 50], greaterEqualStart: "#columnStart" }
    },
    submitHandler: function () {
      renderTableIfValid();
      return false; 
    },
    errorPlacement: function (error, element) {
      error.insertAfter(element);
    }
  });

  $("#matrixForm").on("submit", function (e) {
    e.preventDefault();
    renderTableIfValid();
  });
  $("#clearBtn").on("click", function () {
    $("#tableContainer").empty();
    $("#matrixForm")[0].reset();
    $("#matrixForm").validate().resetForm();
    $("#matrixForm input").removeClass("error");
  });
});
