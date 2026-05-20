function showForm(formId) {
  document.querySelectorAll(".form-box").forEach(form => form.classList.remove("active"));
  document.getElementById(formId).classList.add("active");
  //below to check
  const test = document.querySelectorAll('.form-box');
  console.log(test);
}


