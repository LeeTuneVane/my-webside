
document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("formGopy");
  
    form.addEventListener("submit", function (event) {
      event.preventDefault(); 
      alert("Cảm ơn bạn đã gửi góp ý!");
      form.reset(); 
    });
  });
  