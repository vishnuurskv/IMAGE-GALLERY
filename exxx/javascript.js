<script>
    // Get modal elements
    var modal = document.getElementById("imgModal");
    var modalImg = document.getElementById("modalImg");
    var closeBtn = document.getElementsByClassName("close")[0];

    // When any image is clicked, open it in modal
    document.querySelectorAll(".image").forEach(function(img) {
        img.onclick = function() {
            modal.style.display = "block";
            modalImg.src = this.src;
        }
    });

    // Close modal on clicking 'X'
    closeBtn.onclick = function() {
        modal.style.display = "none";
    }

    // Close modal on clicking outside the image
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
</script>
