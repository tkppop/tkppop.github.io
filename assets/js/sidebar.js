document.addEventListener('DOMContentLoaded', function() {
    // Create sidebar container
    const sidebar = document.createElement('div');
    sidebar.className = 'sidebar';
    sidebar.innerHTML = '<h3>Navigation</h3><ul></ul>';
    document.body.appendChild(sidebar);

    // Get all section headings
    const sections = document.querySelectorAll('h2');
    const sidebarList = sidebar.querySelector('ul');

    // Add each section to the sidebar
    sections.forEach(section => {
        const listItem = document.createElement('li');
        const link = document.createElement('a');
        link.href = `#${section.id}`;
        link.textContent = section.textContent;
        listItem.appendChild(link);
        sidebarList.appendChild(listItem);

        // Add ID to section if it doesn't have one
        if (!section.id) {
            section.id = section.textContent.toLowerCase().replace(/\s+/g, '-');
        }
    });

    // Add smooth scrolling
    document.querySelectorAll('.sidebar a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}); 