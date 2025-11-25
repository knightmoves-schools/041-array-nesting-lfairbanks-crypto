
Listen
<!DOCTYPE html>
<html>
  <head>
    <title>Ice Cream Flavors</title>
  </head>
  <body>
    <h2>Ice Cream Flavors</h2>
    <div id="result"></div>

    <script>
      window.iceCreamFlavors = ['chocolate', 'vanilla', 'twist'];

      const resultDiv = document.getElementById('result');
      const ul = document.createElement('ul');

      iceCreamFlavors.forEach(flavor => {
        const li = document.createElement('li');
        li.textContent = flavor;
        ul.appendChild(li);
      });

      resultDiv.appendChild(ul);
    </script>
  </body>
</html>


