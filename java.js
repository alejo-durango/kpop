<script>

document.querySelector('a[href="#historia"]').addEventListener('click', function(e){
    e.preventDefault();

    document.getElementById('historia').scrollIntoView({
        behavior: 'smooth'
    });
});

document.querySelector('a[href="#grupos"]').addEventListener('click', function(e){
    e.preventDefault();

    document.getElementById('grupos').scrollIntoView({
        behavior: 'smooth'
    });
});

</script>