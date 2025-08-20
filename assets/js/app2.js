document.addEventListener("DOMContentLoaded", function() {
    var currencyRate = 6.00; // replace with current GHS to USD currency rate
  
    var amountv = document.getElementById('amountv');
    amountv.addEventListener("input", updateValue);
  
    function updateValue(e) {
      var am = Math.round(((parseInt(e.srcElement.value) * currencyRate * 100) + 100) / (1 - 0.039), 2);
      document.getElementById("amount").value = am ? am : '';
      document.getElementById("total").innerHTML = "GHS " + (e.srcElement.value * currencyRate).toFixed(2);
    }
  
    function isNumber(evt) {
      evt = (evt) ? evt : window.event;
      var charCode = (evt.which) ? evt.which : evt.keyCode;
      if (charCode > 31 && (charCode < 48 || charCode > 57)) {
        return false;
      }
      return true;
    }
  
    var paymentForm = document.getElementById('paymentForm');
    paymentForm.addEventListener("submit", payWithPaystack, false);
  
    function payWithPaystack(e) {
      e.preventDefault();
      var email = document.getElementById("email-address").value;
      var amount = document.getElementById("amount").value;
      var firstname = document.getElementById("first-name").value;
      var lastname = document.getElementById("last-name").value;
      if (email && amount && firstname && lastname) {
        var handler = PaystackPop.setup({
          key: 'pk_test_10bf13b89be7ea68ddc3220a63cbed68fadc664a', // Replace with your public key
          email: email,
          amount: amount,
          currency: "GHS",
          firstname: firstname,
          lastname: lastname,
          ref: '' + Math.floor((Math.random() * 1000000000) + 1), // generates a pseudo-unique reference. Please replace with a reference you generated. Or remove the line entirely so our API will generate one for you
          // label: "Optional string that replaces customer email"
          onClose: function () {
            alert('Window closed.');
          },
          callback: function (response) {
            var message = 'Payment complete! Reference: ' + response.reference;
            alert(message);
          }
        });
        handler.openIframe();
      } else {
        alert('all fields are required')
      }
    }
  });
  