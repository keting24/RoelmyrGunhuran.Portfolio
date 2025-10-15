let isOriginal = true; 
        const originalColor = '#ececec';  
        const newColor = '#272626ff';  
        
        document.getElementById('colorChangeBtn').addEventListener('click', function() {
            if (isOriginal) {
                document.body.style.backgroundColor = newColor;  
                isOriginal = false;
            } else {
                document.body.style.backgroundColor = originalColor;  
                isOriginal = true;
            }
});