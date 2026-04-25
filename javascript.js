const allPanels = document.querySelectorAll('.panel');

allPanels.forEach(function(panel) 
{
     panel.addEventListener('click', function() {
        allPanels.forEach(function(item) 
        {
      item.classList.remove('active');
    });
     panel.classList.add('active');

  });

});
