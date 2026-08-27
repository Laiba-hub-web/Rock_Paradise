// Visitor counter functionality
        function initVisitorCounter() {
            let count = localStorage.getItem('visitorCount');
            if (!count) {
                count = 0;
            }
            count = parseInt(count) + 1;
            localStorage.setItem('visitorCount', count);
            document.getElementById('visitorCount').textContent = count.toLocaleString();
        }
initVisitorCounter();