document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signupForm");
  const addDiamondForm = document.getElementById("addDiamondForm");
  const diamondList = document.getElementById("diamondList");
  const logoutBtn = document.getElementById("logoutBtn");

  const API_URL = "/api";
  const token = localStorage.getItem("token");

  // Redirect to login if no token and not on login/signup page
  if (!token && !window.location.pathname.includes("login.html") && !window.location.pathname.includes("signup.html")) {
    window.location.href = "/login.html";
  }

  // Handle Login
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      try {
        const res = await fetch(`${API_URL}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (res.ok) {
          localStorage.setItem("token", data.token);
          window.location.href = "/admin/index.html";
        } else {
          alert(data.msg);
        }
      } catch (err) {
        console.error(err);
        alert("Server error");
      }
    });
  }

  // Handle Signup
  if (signupForm) {
    signupForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = document.getElementById("username").value;
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      try {
        const res = await fetch(`${API_URL}/auth/signup`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, email, password }),
        });
        const data = await res.json();
        if (res.ok) {
          localStorage.setItem("token", data.token);
          window.location.href = "/admin/index.html";
        } else {
          alert(data.msg);
        }
      } catch (err) {
        console.error(err);
        alert("Server error");
      }
    });
  }

  // Handle Logout
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      localStorage.removeItem("token");
      window.location.href = "/login.html";
    });
  }

  // Fetch and display diamonds
  async function fetchDiamonds() {
    if (!diamondList) return;
    try {
      const res = await fetch(`${API_URL}/diamond`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        localStorage.removeItem("token");
        window.location.href = "/login.html";
      }
      const diamonds = await res.json();
      diamondList.innerHTML = "";
      diamonds.forEach((diamond) => {
        const row = `
          <tr>
            <td>${diamond.carat}</td>
            <td>${diamond.cut}</td>
            <td>${diamond.color}</td>
            <td>${diamond.clarity}</td>
            <td>$${diamond.price.toFixed(2)}</td>
            <td>
              <button class="btn btn-danger btn-sm delete-btn" data-id="${diamond._id}">Delete</button>
            </td>
          </tr>
        `;
        diamondList.innerHTML += row;
      });
      addDeleteListeners();
    } catch (err) {
      console.error(err);
    }
  }

  // Add delete button listeners
  function addDeleteListeners() {
    document.querySelectorAll(".delete-btn").forEach((button) => {
      button.addEventListener("click", async (e) => {
        const id = e.target.dataset.id;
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
                addDiamondForm.reset();
                fetchDiamonds();
            } else {
                const data = await res.json();
                alert(data.msg || 'Failed to add diamond');
            }
        } catch (error) {
            console.error('Error adding diamond:', error);
        }
    });
  }

  // Initial fetch of diamonds
  if (window.location.pathname.includes("index.html")) {
    fetchDiamonds();
  }
});


