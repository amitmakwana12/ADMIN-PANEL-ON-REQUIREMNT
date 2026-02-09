document.addEventListener("DOMContentLoaded", () => {
    const reportContainer = document.getElementById("reportContainer");
    const logoutBtn = document.getElementById("logoutBtn");

    const API_URL = "/api";
    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "/login.html";
    }

    // Logout
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("token");
            window.location.href = "/login.html";
        });
    }

    // Fetch and display diamonds
    async function fetchDiamonds() {
        try {
            const res = await fetch(`${API_URL}/diamond`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.status === 401) {
                localStorage.removeItem("token");
                window.location.href = "/login.html";
            }
            const diamonds = await res.json();
            renderReports(diamonds);
        } catch (err) {
            console.error(err);
        }
    }
    
    function renderReports(diamonds) {
        reportContainer.innerHTML = "";
        diamonds.forEach((diamond) => {
            const reportCard = `
                <div class="card report-card mb-4">
                    <div class="card-header">
                        <h5 class="card-title mb-0">Diamond Report - ID: ${diamond._id}</h5>
                    </div>
                    <div class="card-body">
                        <div class="row">
                            <div class="col-md-6">
                                <p><strong>Carat:</strong> ${diamond.carat}</p>
                                <p><strong>Cut:</strong> ${diamond.cut}</p>
                                <p><strong>Color:</strong> ${diamond.color}</p>
                                <p><strong>Clarity:</strong> ${diamond.clarity}</p>
                            </div>
                            <div class="col-md-6">
                                <p><strong>Price:</strong> $${diamond.price.toFixed(2)}</p>
                                <p><strong>Shape:</strong> ${diamond.shape}</p>
                                <p><strong>Polish:</strong> ${diamond.polish}</p>
                                <p><strong>Kapan:</strong> ${diamond.kapan || 'N/A'}</p>
                                <p><strong>Series No.:</strong> ${diamond.series_no || 'N/A'}</p>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            reportContainer.innerHTML += reportCard;
        });
        feather.replace();
    }

    fetchDiamonds();
});
