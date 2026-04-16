$(document).ready(function() {
    // Attach click event using jQuery to fetch new images
    $('#fetchMoreBtn').on('click', function(e) {
        e.preventDefault();
        
        var $btn = $(this);
        var originalText = $btn.text();
        
        // Give visual feedback using jQuery
        $btn.text('Fetching Pups... 🐾');
        $btn.css('opacity', '0.7');
        $btn.prop('disabled', true);
        
        // Fade out existing gallery items
        $('.gallery-item').fadeTo(300, 0.2);
        
        // jQuery AJAX call to public Dog API
        $.ajax({
            url: "https://dog.ceo/api/breeds/image/random/9",
            method: "GET",
            success: function(data) {
                if(data.status === "success") {
                    $('.gallery').empty(); // Clear old images
                    
                    // Iterate through new images using jQuery $.each
                    $.each(data.message, function(index, imageUrl) {
                        var itemHTML = `
                            <div class="gallery-item" style="display:none;">
                                <img src="${imageUrl}" alt="Random Dog Picture" />
                            </div>
                        `;
                        var $item = $(itemHTML);
                        $('.gallery').append($item);
                        
                        // Staggered fade in animation for each new image
                        $item.delay(index * 100).fadeIn(400); 
                    });
                }
            },
            error: function() {
                alert("Whoops! Couldn't fetch more dogs from the API.");
            },
            complete: function() {
                // Restore button state
                $btn.text(originalText);
                $btn.css('opacity', '1');
                $btn.prop('disabled', false);
            }
        });
    });

    // Event delegation using jQuery for dynamically added images
    // Clicking an image will do a quick playful bounce animation
    $('.gallery').on('click', '.gallery-item img', function() {
        $(this).animate({
            width: "90%",
            height: "90%",
            margin: "5%"
        }, 150).animate({
            width: "100%",
            height: "100%",
            margin: "0"
        }, 150);
    });
});
