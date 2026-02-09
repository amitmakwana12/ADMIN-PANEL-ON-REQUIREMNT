document.addEventListener("DOMContentLoaded", () => {
    const diamondList = document.getElementById("diamondList");
    const addDiamondForm = document.getElementById("addDiamondForm");
    const logoutBtn = document.getElementById("logoutBtn");
    const tableTitle = document.getElementById("table-title");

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
    async function fetchDiamonds(filterType, filterValue) {
        let url = `${API_URL}/diamond`;
        if (filterType && filterValue) {
            url = `${API_URL}/diamond/filter?${filterType}=${filterValue}`;
            tableTitle.textContent = `Diamonds with ${filterType}: ${filterValue}`;
        } else {
            tableTitle.textContent = 'All Diamonds';
        }

        try {
            const res = await fetch(url, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.status === 401) {
                localStorage.removeItem("token");
                window.location.href = "/login.html";
            }
            const diamonds = await res.json();
            renderDiamonds(diamonds);
        } catch (err) {
            console.error(err);
        }
    }
    
    function renderDiamonds(diamonds) {
        diamondList.innerHTML = "";
        diamonds.forEach((diamond) => {
            const row = `
              <tr>
                <td>${diamond.carat}</td>
                <td>${diamond.cut}</td>
                <td>${diamond.color}</td>
                <td>${diamond.clarity}</td>
                <td>$${diamond.price.toFixed(2)}</td>
                <td>${diamond.shape}</td>
                <td>${diamond.polish}</td>
                <td>
                  <a href="/admin/edit-diamond.html?id=${diamond._id}" class="btn btn-primary btn-sm edit-btn"><i data-feather="edit"></i></a>
                  <button class="btn btn-danger btn-sm delete-btn" data-id="${diamond._id}"><i data-feather="trash-2"></i></button>
                </td>
              </tr>
            `;
            diamondList.innerHTML += row;
        });
        feather.replace();
        addDeleteListeners();
    }
    
    // Add delete button listeners
    function addDeleteListeners() {
        document.querySelectorAll(".delete-btn").forEach((button) => {
            button.addEventListener("click", async (e) => {
                const id = e.currentTarget.dataset.id;
                try {
                    const res = await fetch(`${API_URL}/diamond/${id}`, {
                        method: "DELETE",
                        headers: { Authorization: `Bearer ${token}` },
                    });
                    if (res.ok) {
                        fetchDiamonds();
                    } else {
                        alert("Failed to delete diamond");
                    }
                } catch (err) {
                    console.error(err);
                }
            });
        });
    }

    // Handle Add Diamond Form submission
    if (addDiamondForm) {
        addDiamondForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const carat = document.getElementById('carat').value;
            const cut = document.getElementById('cut').value;
            const color = document.getElementById('color').value;
            const clarity = document.getElementById('clarity').value;
            const price = document.getElementById('price').value;
            const shape = document.getElementById('shape').value;
            const polish = document.getElementById('polish').value;
            const kapan = document.getElementById('kapan').value;
            const series_no = document.getElementById('series_no').value;

            try {
                const res = await fetch(`${API_URL}/diamond`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ carat, cut, color, clarity, price, shape, polish, kapan, series_no }),
                });
                if (res.ok) {
                    window.location.href = "/admin/index.html";
                } else {
                    const data = await res.json();
                    alert(data.msg || 'Failed to add diamond');
                }
            } catch (error) {
                console.error('Error adding diamond:', error);
            }
        });
    }

    // Filtering
    document.querySelectorAll(".filter-link").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const filterType = e.target.dataset.filterType;
            const filterValue = e.target.dataset.filterValue;
            fetchDiamonds(filterType, filterValue);
        });
    });

    // Initial fetch
    if(diamondList) {
        fetchDiamonds();
    }
    
    // Fetch and display users
    async function fetchUsers() {
        const userList = document.getElementById("userList");
        if (!userList) return;

        try {
            const res = await fetch(`${API_URL}/auth/users`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.status === 401) {
                localStorage.removeItem("token");
                window.location.href = "/login.html";
            }
            const users = await res.json();
            userList.innerHTML = "";
            users.forEach((user) => {
                const row = `
                  <tr data-id="${user._id}">
                    <td><span class="user-username">${user.username}</span><input type="text" class="form-control edit-username" value="${user.username}" style="display:none;"></td>
                    <td><span class="user-email">${user.email}</span><input type="email" class="form-control edit-email" value="${user.email}" style="display:none;"></td>
                    <td>
                      <button class="btn btn-primary btn-sm edit-user-btn"><i data-feather="edit"></i></button>
                      <button class="btn btn-success btn-sm save-user-btn" style="display:none;"><i data-feather="save"></i></button>
                      <button class="btn btn-danger btn-sm delete-user-btn"><i data-feather="trash-2"></i></button>
                    </td>
                  </tr>
                `;
                userList.innerHTML += row;
            });
            feather.replace();
            addDeleteUserListeners();
            addEditUserListeners();
        } catch (err) {
            console.error(err);
        }
    }

    // Add edit user button listeners
    function addEditUserListeners() {
        document.querySelectorAll(".edit-user-btn").forEach((button) => {
            button.addEventListener("click", (e) => {
                const row = e.currentTarget.closest("tr");
                const userId = row.dataset.id;
                
                row.querySelector(".user-username").style.display = "none";
                row.querySelector(".edit-username").style.display = "block";
                row.querySelector(".user-email").style.display = "none";
                row.querySelector(".edit-email").style.display = "block";

                e.currentTarget.style.display = "none"; // Hide edit button
                row.querySelector(".save-user-btn").style.display = "inline-block"; // Show save button
            });
        });

        document.querySelectorAll(".save-user-btn").forEach((button) => {
            button.addEventListener("click", async (e) => {
                const row = e.currentTarget.closest("tr");
                const userId = row.dataset.id;
                const newUsername = row.querySelector(".edit-username").value;
                const newEmail = row.querySelector(".edit-email").value;

                try {
                    const res = await fetch(`${API_URL}/auth/users/${userId}`, {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json",
                            Authorization: `Bearer ${token}`,
                        },
                        body: JSON.stringify({ username: newUsername, email: newEmail }),
                    });

                    if (res.ok) {
                        fetchUsers(); // Re-fetch users to update the list
                    } else {
                        const data = await res.json();
                        alert(data.msg || "Failed to update user");
                    }
                } catch (err) {
                    console.error(err);
                    alert("Server error during user update");
                }
            });
        });

    // Add delete user button listeners
    function addDeleteUserListeners() {
        document.querySelectorAll(".delete-user-btn").forEach((button) => {
            button.addEventListener("click", async (e) => {
                const id = e.currentTarget.dataset.id;
                if (!confirm("Are you sure you want to delete this user?")) {
                    return;
                }
                try {
                    const res = await fetch(`${API_URL}/auth/users/${id}`, {
                        method: "DELETE",
                        headers: { Authorization: `Bearer ${token}` },
                    });
                    if (res.ok) {
                        fetchUsers();
                    } else {
                        alert("Failed to delete user");
                    }
                } catch (err) {
                    console.error(err);
                }
            });
        });
    }

    // Initial fetch for users page
    if (window.location.pathname.includes("users.html")) {
        fetchUsers();
    }

    
    // Handle Edit Diamond Form
    const editDiamondForm = document.getElementById("editDiamondForm");
    if (editDiamondForm) {
        const urlParams = new URLSearchParams(window.location.search);
        const diamondId = urlParams.get('id');

        // Fetch diamond data and populate the form
        async function populateEditForm() {
            try {
                const res = await fetch(`${API_URL}/diamond/${diamondId}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                if (!res.ok) {
                    throw new Error("Failed to fetch diamond data");
                }
                const diamond = await res.json();
                document.getElementById('diamondId').value = diamond._id;
                document.getElementById('carat').value = diamond.carat;
                document.getElementById('cut').value = diamond.cut;
                document.getElementById('color').value = diamond.color;
                document.getElementById('clarity').value = diamond.clarity;
                document.getElementById('price').value = diamond.price;
                document.getElementById('shape').value = diamond.shape;
                document.getElementById('polish').value = diamond.polish;
                document.getElementById('kapan').value = diamond.kapan || '';
                document.getElementById('series_no').value = diamond.series_no || '';
            } catch (err) {
                console.error(err);
                alert("Error loading diamond data.");
            }
        }

        populateEditForm();

        // Handle form submission
        editDiamondForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const id = document.getElementById('diamondId').value;
            const carat = document.getElementById('carat').value;
            const cut = document.getElementById('cut').value;
            const color = document.getElementById('color').value;
            const clarity = document.getElementById('clarity').value;
            const price = document.getElementById('price').value;
            const shape = document.getElementById('shape').value;
            const polish = document.getElementById('polish').value;
            const kapan = document.getElementById('kapan').value;
            const series_no = document.getElementById('series_no').value;

            try {
                const res = await fetch(`${API_URL}/diamond/${id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ carat, cut, color, clarity, price, shape, polish, kapan, series_no }),
                });
                if (res.ok) {
                    window.location.href = "/admin/index.html";
                } else {
                    const data = await res.json();
                    alert(data.msg || 'Failed to update diamond');
                }
            } catch (error) {
                console.error('Error updating diamond:', error);
            }
        });
    }
});
