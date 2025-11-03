// Functionality for selecting and deselecting items
const selectedItems = new Set(); // Use a Set to avoid duplicates
const selectedList = document.getElementById('selected-list');
const selectedItemsContainer = document.getElementById('selected-items');

// Add click event to each image
document.querySelectorAll('.imagen').forEach(imagen => {
    imagen.addEventListener('click', () => {
        const name = imagen.querySelector('.nombre').textContent;
        if (!selectedItems.has(name)) {
            selectedItems.add(name);
            updateSelectedList();
        }
    });
});

// Function to update the selected list display
function updateSelectedList() {
    selectedItemsContainer.innerHTML = ''; // Clear the list
    selectedItems.forEach(name => {
        const item = document.createElement('span');
        item.className = 'selected-item';
        item.textContent = name;
        item.addEventListener('click', () => {
            selectedItems.delete(name);
            updateSelectedList();
        });
        selectedItemsContainer.appendChild(item);
    });
    // Show or hide the list based on selections
    selectedList.style.display = selectedItems.size > 0 ? 'block' : 'none';
}