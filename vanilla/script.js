document.getElementById('note-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const title = document.getElementById('note-title').value;
    const desc = document.getElementById('note-desc').value;
    const date = document.getElementById('note-date').value;

    console.log('Note Added:', { title, desc, date });
    
    // Clear the form after submission
    document.getElementById('note-form').reset();
    
    // Alert the user (can be removed later)
    alert(`Note "${title}" added successfully!`);
});
