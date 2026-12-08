$(document).ready(function () {

  function posodobiGumbe() {
    var zanrVnos = $("#zanr-vnos").val().trim() !== "";
    var filmVnos = $("#film-vnos").val().trim() !== "";
    var zanrIzbran = $("#seznam-zanrov .active").length > 0;
    var filmiIzbrani = $("#tabela-filmov tbody .table-danger").length > 0;

    $("#zanr-dodaj").prop("disabled", !zanrVnos);
    $("#zanr-brisi").prop("disabled", !zanrIzbran);
    $("#film-dodaj").prop("disabled", !(filmVnos && zanrIzbran));
    $("#film-brisi").prop("disabled", !filmiIzbrani);
  }

  $("#zanr-vnos").on("input", posodobiGumbe);

  $("#zanr-dodaj").click(function () {
    var ime = $("#zanr-vnos").val().trim();
    var element = $("<li>")
      .addClass("list-group-item list-group-item-action")
      .text(ime);
    $("#seznam-zanrov").append(element);
    $("#zanr-vnos").val("");
    posodobiGumbe();
  });

  $("#seznam-zanrov").on("click", "li", function () {
    $("#seznam-zanrov li").removeClass("active");
    $(this).addClass("active");
    posodobiGumbe();
  });

  $("#zanr-brisi").click(function () {
    $("#seznam-zanrov .active").remove();
    posodobiGumbe();
  });

  $("#film-vnos").on("input", posodobiGumbe);

  $("#film-dodaj").click(function () {
    var naslov = $("#film-vnos").val().trim();
    var zanr = $("#seznam-zanrov .active").text();
    var stevilka = $("#tabela-filmov tbody tr").length + 1;
    var datum = new Date().toISOString();

    var vrstica = $("<tr>").append(
      $("<td>").text(stevilka),
      $("<td>").text(naslov),
      $("<td>").text(zanr),
      $("<td>").text(datum)
    );

    $("#tabela-filmov tbody").append(vrstica);
    $("#film-vnos").val("");
    posodobiGumbe();
  });

  $("#tabela-filmov tbody").on("click", "tr", function () {
    $(this).toggleClass("table-danger");
    posodobiGumbe();
  });

  $("#film-brisi").click(function () {
    $("#tabela-filmov tbody .table-danger").remove();

    $("#tabela-filmov tbody tr").each(function (indeks) {
      $(this).find("td").first().text(indeks + 1);
    });

    posodobiGumbe();
  });

  posodobiGumbe();
});
