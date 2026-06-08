// ========== SUPABASE CONFIGURATION ==========
// Supabase project credentials
const supabaseUrl = "https://rtdufppudpbfmsrhfeqg.supabase.co";
const supabaseKey = "sb_publishable_qAckxaFawIGADwNyibT0OQ_eLGoRsEN";

// Initialize Supabase client
const { createClient } = supabase;
const client = createClient(supabaseUrl, supabaseKey);

// ========== LOADER FUNCTIONS ==========
// Show loading overlay
function showLoader() {
  const loaderOverlay = document.getElementById('loader-overlay');
  if (loaderOverlay) {
    loaderOverlay.style.display = 'flex';
  }
}

// Hide loading overlay
function hideLoader() {
  const loaderOverlay = document.getElementById('loader-overlay');
  if (loaderOverlay) {
    loaderOverlay.style.display = 'none';
  }
}

// ========== VALIDATION FUNCTIONS (Project 4 Requirement) ==========
// Validate username: required, min 3 chars, max 20 chars, only letters/numbers/underscore
function validateUsername(username) {
  if (!username || username.trim() === '') {
    return { valid: false, message: '❌ Username is required' };
  }
  if (username.length < 3) {
    return { valid: false, message: '❌ Username must be at least 3 characters' };
  }
  if (username.length > 20) {
    return { valid: false, message: '❌ Username must be less than 20 characters' };
  }
  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    return { valid: false, message: '❌ Username can only contain letters, numbers, and underscore' };
  }
  return { valid: true, message: '✓ Username looks good!' };
}

// Validate email: required, proper email format
function validateEmail(email) {
  if (!email || email.trim() === '') {
    return { valid: false, message: '❌ Email is required' };
  }
  // Proper email regex pattern
  const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, message: '❌ Enter a valid email address (e.g., name@example.com)' };
  }
  return { valid: true, message: '✓ Email is valid!' };
}

// Validate password: required, min 6 chars, at least one number
function validatePassword(password) {
  if (!password) {
    return { valid: false, message: '❌ Password is required' };
  }
  if (password.length < 6) {
    return { valid: false, message: '❌ Password must be at least 6 characters' };
  }
  if (!/[0-9]/.test(password)) {
    return { valid: false, message: '❌ Password must contain at least one number' };
  }
  return { valid: true, message: '✓ Password is strong!' };
}

// ========== REAL-TIME VALIDATION (Project 4 Feature) ==========
// Setup real-time validation on signup form fields
function setupRealTimeValidation() {
  const usernameInput = document.getElementById('signup-username');
  const emailInput = document.getElementById('signup-email');
  const passwordInput = document.getElementById('signup-password');
  const successMsgDiv = document.getElementById('successMsg');

  // Check all fields and show global success message if all valid
  function checkAllFields() {
    const usernameValid = usernameInput ? validateUsername(usernameInput.value).valid : false;
    const emailValid = emailInput ? validateEmail(emailInput.value).valid : false;
    const passwordValid = passwordInput ? validatePassword(passwordInput.value).valid : false;

    if (successMsgDiv) {
      if (usernameValid && emailValid && passwordValid) {
        successMsgDiv.classList.remove('hidden');
        successMsgDiv.innerHTML = '✓ All fields are valid! You can now Sign Up.';
      } else {
        successMsgDiv.classList.add('hidden');
      }
    }
  }

  // Real-time validation on username input
  if (usernameInput) {
    usernameInput.addEventListener('input', function() {
      const result = validateUsername(this.value);
      const errorDiv = document.getElementById('usernameError');
      if (errorDiv) {
        if (!result.valid) {
          errorDiv.textContent = result.message;
          errorDiv.classList.remove('hidden');
          this.classList.add('error-input');
          this.classList.remove('valid-input');
        } else {
          errorDiv.textContent = result.message;
          errorDiv.classList.remove('hidden');
          errorDiv.classList.add('text-green-500');
          errorDiv.classList.remove('text-red-500');
          this.classList.remove('error-input');
          this.classList.add('valid-input');
        }
      }
      checkAllFields();
    });
  }

  // Real-time validation on email input
  if (emailInput) {
    emailInput.addEventListener('input', function() {
      const result = validateEmail(this.value);
      const errorDiv = document.getElementById('emailError');
      if (errorDiv) {
        if (!result.valid) {
          errorDiv.textContent = result.message;
          errorDiv.classList.remove('hidden');
          errorDiv.classList.remove('text-green-500');
          errorDiv.classList.add('text-red-500');
          this.classList.add('error-input');
          this.classList.remove('valid-input');
        } else {
          errorDiv.textContent = result.message;
          errorDiv.classList.remove('hidden');
          errorDiv.classList.add('text-green-500');
          errorDiv.classList.remove('text-red-500');
          this.classList.remove('error-input');
          this.classList.add('valid-input');
        }
      }
      checkAllFields();
    });
  }

  // Real-time validation on password input with hint update
  if (passwordInput) {
    passwordInput.addEventListener('input', function() {
      const result = validatePassword(this.value);
      const errorDiv = document.getElementById('passwordError');
      const passwordHint = document.getElementById('passwordHint');
      
      if (errorDiv) {
        if (!result.valid) {
          errorDiv.textContent = result.message;
          errorDiv.classList.remove('hidden');
          errorDiv.classList.remove('text-green-500');
          errorDiv.classList.add('text-red-500');
          this.classList.add('error-input');
          this.classList.remove('valid-input');
          if (passwordHint) {
            passwordHint.classList.add('invalid');
            passwordHint.classList.remove('valid');
          }
        } else {
          errorDiv.textContent = result.message;
          errorDiv.classList.remove('hidden');
          errorDiv.classList.add('text-green-500');
          errorDiv.classList.remove('text-red-500');
          this.classList.remove('error-input');
          this.classList.add('valid-input');
          if (passwordHint) {
            passwordHint.classList.remove('invalid');
            passwordHint.classList.add('valid');
          }
        }
      }
      checkAllFields();
    });
  }
}

// ========== LOGIN VALIDATION HELPERS ==========
// Show error message for login fields
function showLoginError(inputId, errorDivId, message) {
  const input = document.getElementById(inputId);
  const errorDiv = document.getElementById(errorDivId);
  if (input) {
    input.classList.add('error-input');
  }
  if (errorDiv) {
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
  }
}

// Clear all login error messages and styles
function clearLoginErrors() {
  const inputs = ['login-email', 'login-password'];
  inputs.forEach(id => {
    const input = document.getElementById(id);
    if (input) {
      input.classList.remove('error-input');
    }
  });
  const errorDivs = ['loginEmailError', 'loginPasswordError'];
  errorDivs.forEach(id => {
    const div = document.getElementById(id);
    if (div) {
      div.classList.add('hidden');
      div.textContent = '';
    }
  });
}

// ========== PASSWORD TOGGLE FUNCTIONALITY ==========
// Toggle password visibility for login page
const togglePassword1 = document.getElementById('toggleLoginPassword');
const passwordInput1 = document.getElementById('login-password');
const eyeIcon1 = document.getElementById('loginEyeIcon');

if (togglePassword1 && passwordInput1 && eyeIcon1) {
  togglePassword1.addEventListener('click', () => {
    const type = passwordInput1.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput1.setAttribute('type', type);
    eyeIcon1.classList.toggle('fa-eye');
    eyeIcon1.classList.toggle('fa-eye-slash');
  });
}

// Toggle password visibility for signup page
const togglePassword2 = document.getElementById('togglesignupPassword');
const passwordInput2 = document.getElementById('signup-password');
const eyeIcon2 = document.getElementById('signupEyeIcon');

if (togglePassword2 && passwordInput2 && eyeIcon2) {
  togglePassword2.addEventListener('click', () => {
    const type = passwordInput2.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput2.setAttribute('type', type);
    eyeIcon2.classList.toggle('fa-eye');
    eyeIcon2.classList.toggle('fa-eye-slash');
  });
}

// ========== SIGNUP FUNCTIONALITY (with validation) ==========
const signupBtn = document.getElementById('signup-btn');
if (signupBtn) {
  signupBtn.addEventListener('click', async (e) => {
    e.preventDefault();
    
    const username = document.getElementById('signup-username');
    const email = document.getElementById('signup-email');
    const password = document.getElementById('signup-password');

    // Final validation before submit
    const nameResult = validateUsername(username.value);
    const emailResult = validateEmail(email.value);
    const passResult = validatePassword(password.value);

    // Show error if username invalid
    if (!nameResult.valid) {
      const errorDiv = document.getElementById('usernameError');
      if (errorDiv) {
        errorDiv.textContent = nameResult.message;
        errorDiv.classList.remove('hidden');
      }
      username.classList.add('error-input');
      return;
    }

    // Show error if email invalid
    if (!emailResult.valid) {
      const errorDiv = document.getElementById('emailError');
      if (errorDiv) {
        errorDiv.textContent = emailResult.message;
        errorDiv.classList.remove('hidden');
      }
      email.classList.add('error-input');
      return;
    }

    // Show error if password invalid
    if (!passResult.valid) {
      const errorDiv = document.getElementById('passwordError');
      if (errorDiv) {
        errorDiv.textContent = passResult.message;
        errorDiv.classList.remove('hidden');
      }
      password.classList.add('error-input');
      return;
    }

    // Proceed with Supabase signup
    try {
      showLoader();
      signupBtn.disabled = true;
      
      const { data, error } = await client.auth.signUp({
        email: email.value,
        password: password.value,
        options: {
          data: {
            full_name: username.value,
          },
        },
      });

      if (error) throw error;
      
      if (data) {
        Swal.fire({
          icon: 'success',
          title: 'Signup Successful!',
          text: 'Welcome to Blog Application!',
          confirmButtonColor: '#D4AF37',
          timer: 2000,
          willClose: () => {
            window.location.href = 'post.html';
          }
        });
      }
    } catch (error) {
      console.error('Signup error:', error);
      Swal.fire({
        icon: 'error',
        title: 'Signup Failed',
        text: error.message || 'Something went wrong',
        confirmButtonColor: '#d33'
      });
    } finally {
      hideLoader();
      signupBtn.disabled = false;
    }
  });
}

// ========== LOGIN FUNCTIONALITY (with validation) ==========
const loginBtn = document.getElementById('login-btn');
if (loginBtn) {
  loginBtn.addEventListener('click', async () => {
    const email = document.getElementById('login-email');
    const password = document.getElementById('login-password');
    
    clearLoginErrors();
    let hasError = false;

    // Validate email field
    if (!email.value || email.value.trim() === '') {
      showLoginError('login-email', 'loginEmailError', '❌ Email is required');
      hasError = true;
    } else if (!email.value.includes('@') || !email.value.includes('.')) {
      showLoginError('login-email', 'loginEmailError', '❌ Enter a valid email address');
      hasError = true;
    }

    // Validate password field
    if (!password.value) {
      showLoginError('login-password', 'loginPasswordError', '❌ Password is required');
      hasError = true;
    } else if (password.value.length < 6) {
      showLoginError('login-password', 'loginPasswordError', '❌ Password must be at least 6 characters');
      hasError = true;
    }

    if (hasError) return;

    // Proceed with Supabase login
    try {
      showLoader();
      loginBtn.disabled = true;
      
      const { data, error } = await client.auth.signInWithPassword({
        email: email.value,
        password: password.value,
      });

      if (error) throw error;
      
      if (data) {
        const successMsg = document.getElementById('loginSuccessMsg');
        if (successMsg) {
          successMsg.textContent = '✓ Login successful! Redirecting...';
          successMsg.classList.remove('hidden');
        }
        setTimeout(() => {
          window.location.href = 'post.html';
        }, 1000);
      }
    } catch (error) {
      console.error('Login error:', error);
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: error.message || 'Invalid email or password',
        confirmButtonColor: '#d33'
      });
    } finally {
      hideLoader();
      loginBtn.disabled = false;
    }
  });
}

// ========== LOGOUT FUNCTIONALITY ==========
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', async () => {
    try {
      showLoader();
      const { error } = await client.auth.signOut();
      if (error) throw error;
      
      Swal.fire({
        icon: 'success',
        title: 'Logged Out',
        text: 'You have been successfully logged out',
        confirmButtonColor: '#28a745',
        timer: 1500
      }).then(() => {
        window.location.href = 'index.html';
      });
    } catch (error) {
      console.error('Logout error:', error);
      Swal.fire({
        icon: 'error',
        title: 'Logout Failed',
        text: error.message,
        confirmButtonColor: '#d33'
      });
    } finally {
      hideLoader();
    }
  });
}

// ========== USER PROFILE DISPLAY ==========
// Fetch and display current user profile info
async function displayUserProfile() {
  try {
    const { data: { user }, error } = await client.auth.getUser();
    if (error) throw error;

    if (user) {
      const profileAvatar = document.getElementById('profile-avatar');
      const profileName = document.getElementById('profile-name');

      if (profileName) {
        profileName.textContent = user.user_metadata?.full_name || user.email;
      }
      
      if (profileAvatar) {
        const initials = (user.user_metadata?.full_name || user.email || 'U').charAt(0).toUpperCase();
        profileAvatar.src = `https://ui-avatars.com/api/?name=${initials}&background=D4AF37&color=fff&rounded=true&bold=true`;
      }
    }
  } catch (err) {
    console.error('Error fetching user profile:', err.message);
  }
}

// ========== CREATE POST FUNCTIONALITY ==========
const submitPost = document.getElementById('submitPost');
if (submitPost) {
  submitPost.addEventListener('click', async () => {
    const userTitle = document.getElementById('post-title');
    const userDescription = document.getElementById('postdescrib');
    
    // Validate post title
    if (!userTitle.value.trim()) {
      Swal.fire({
        icon: 'warning',
        title: 'Missing Title',
        text: 'Please enter a post title',
        confirmButtonColor: '#3085d6'
      });
      userTitle.classList.add('error-input');
      return;
    }
    userTitle.classList.remove('error-input');
    
    // Validate post description
    if (!userDescription.value.trim()) {
      Swal.fire({
        icon: 'warning',
        title: 'Missing Description',
        text: 'Please enter post content',
        confirmButtonColor: '#3085d6'
      });
      userDescription.classList.add('error-input');
      return;
    }
    userDescription.classList.remove('error-input');

    // Insert post into Supabase
    try {
      showLoader();
      submitPost.disabled = true;

      const { data: { user }, error: authError } = await client.auth.getUser();
      if (authError || !user) throw authError || new Error('User not found.');

      const { error } = await client.from('posts').insert([
        {
          user_id: user.id,
          title: userTitle.value.trim(),
          description: userDescription.value.trim(),
        }
      ]);

      if (error) throw error;

      Swal.fire({
        icon: 'success',
        title: 'Success!',
        text: 'Post created successfully!',
        confirmButtonColor: '#28a745'
      });
      
      // Clear form after successful post
      userTitle.value = '';
      userDescription.value = '';
      
    } catch (error) {
      console.error('Error creating post:', error);
      Swal.fire({
        icon: 'error',
        title: 'Post Creation Failed',
        text: error.message,
        confirmButtonColor: '#d33'
      });
    } finally {
      hideLoader();
      submitPost.disabled = false;
    }
  });
}

// ========== HELPER FUNCTIONS ==========
// Count words in a string (for Read More feature)
function getWordCount(str) {
  if (!str) return 0;
  return str.trim().split(/\s+/).filter(word => word.length > 0).length;
}

// Escape HTML special characters to prevent XSS attacks
function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>]/g, function(m) {
    if (m === '&') return '&amp;';
    if (m === '<') return '&lt;';
    if (m === '>') return '&gt;';
    return m;
  });
}

// ========== READ ALL POSTS (Public Feed) ==========
// Fetch and display all posts from all users
async function readAllPosts() {
  try {
    showLoader();
    const { data, error } = await client.from('posts').select();

    if (error) throw error;

    if (data && document.getElementById('container')) {
      const box = document.getElementById('container');
      
      if (data.length === 0) {
        box.innerHTML = `<div class="empty-state"><i class="fas fa-feather-alt text-5xl mb-4" style="color: var(--gold-soft);"></i><h3 class="text-2xl font-bold">No posts yet</h3><p class="text-gray-600">Be the first to create a blog post!</p></div>`;
        hideLoader();
        return;
      }
      
      // Generate HTML for each post with Read More feature (30 words threshold)
      box.innerHTML = data
        .map(({ id, title, description }) => {
          const wordCount = getWordCount(description);
          const shouldShowFull = wordCount <= 30;
          const displayDescription = shouldShowFull ? description : description.slice(0, 170) + "...";
          const showReadMoreBtn = !shouldShowFull;
          const displayTitle = title.length > 50 ? title.slice(0, 47) + "..." : title;

          return `
            <div id="${id}" class="blog-card">
              <h4>${escapeHtml(displayTitle)}</h4>
              <div class="description-full" style="flex-grow: 1;">${escapeHtml(displayDescription).replace(/\n/g, '<br>')}</div>
              ${showReadMoreBtn ? `<button class="read-more-btn mt-3" data-full="${escapeHtml(description).replace(/"/g, '&quot;')}">📖 Read More</button>` : ''}
            </div>
          `;
        })
        .join('');

      // Add click event listeners to all Read More buttons
      document.querySelectorAll('.read-more-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const fullText = btn.getAttribute('data-full');
          Swal.fire({
            title: '📄 Complete Post',
            html: `<div style="text-align: left; max-height: 400px; overflow-y: auto; white-space: pre-wrap; font-size: 0.95rem;">${escapeHtml(fullText).replace(/\n/g, '<br>')}</div>`,
            confirmButtonText: 'Close',
            confirmButtonColor: '#D4AF37',
            background: 'rgba(255,255,245,0.95)',
            backdrop: 'blur(8px)'
          });
        });
      });
    }
  } catch (error) {
    console.error('Error loading posts:', error);
    Swal.fire({ icon: 'error', title: 'Loading Failed', text: error.message });
  } finally {
    hideLoader();
  }
}

// ========== READ MY POSTS (User's Own Posts) ==========
// Fetch and display only logged-in user's posts with edit/delete options
async function readMyPosts() {
  const { data: { user } } = await client.auth.getUser();
  if (!user) return;

  const { data, error } = await client.from('posts').select().eq('user_id', user.id);

  if (error) {
    console.error(error);
    Swal.fire({ icon: 'error', title: 'Error', text: 'Failed to load your posts' });
    return;
  }

  const box = document.getElementById('container');
  if (!box) return;

  if (data.length === 0) {
    box.innerHTML = `<div class="empty-state"><i class="fas fa-pen-fancy text-5xl mb-4" style="color: var(--gold-soft);"></i><h3 class="text-2xl font-bold">No posts yet</h3><p class="text-gray-600">Start writing your first blog!</p></div>`;
    return;
  }

  // Generate HTML for each post with Edit and Delete buttons
  box.innerHTML = data
    .map(({ id, title, description }) => {
      const displayTitle = title.length > 50 ? title.slice(0, 47) + "..." : title;

      return `
        <div id="${id}" class="blog-card">
          <h4>${escapeHtml(displayTitle)}</h4>
          <div class="description-full" style="flex-grow: 1;">${escapeHtml(description).replace(/\n/g, '<br>')}</div>
          <div class="d-flex justify-content-center gap-3 mt-4">
            <button class="btn-edit edit-btn" data-id="${id}" data-title="${escapeHtml(title).replace(/"/g, '&quot;')}" data-description="${escapeHtml(description).replace(/"/g, '&quot;')}"><i class="fas fa-edit"></i> Edit</button>
            <button onclick="deletePost('${id}')" class="btn-delete"><i class="fas fa-trash-alt"></i> Delete</button>
          </div>
        </div>`;
    })
    .join('');

  // Add edit button event listeners
  document.querySelectorAll('.edit-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      updatePost(btn.dataset.id, btn.dataset.title, btn.dataset.description);
    });
  });
}

// ========== DELETE POST FUNCTIONALITY ==========
// Delete a post after confirmation
async function deletePost(postId) {
  const result = await Swal.fire({
    title: 'Are you sure?',
    text: "You won't be able to revert this!",
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Yes, delete it!',
    cancelButtonText: 'No, cancel!',
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6'
  });

  if (result.isConfirmed) {
    try {
      showLoader();
      const { error } = await client.from('posts').delete().eq('id', postId);
      if (error) throw error;
      
      Swal.fire({
        title: 'Deleted!',
        text: 'Your post has been deleted.',
        icon: 'success',
        confirmButtonColor: '#28a745'
      });
      readMyPosts(); // Refresh the posts list
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to delete post',
        confirmButtonColor: '#d33'
      });
    } finally {
      hideLoader();
    }
  }
}

// ========== UPDATE POST FUNCTIONALITY ==========
// Update an existing post using SweetAlert modal
async function updatePost(postId, postTitle, postDescription) {
  const { value: formValues } = await Swal.fire({
    title: 'Update Post',
    html: `
      <div class="mb-3">
        <label for="swal-input1" class="form-label">Post Title</label>
        <input id="swal-input1" class="form-control" value="${postTitle}">
      </div>
      <div class="mb-3">
        <label for="swal-input2" class="form-label">Post Description</label>
        <textarea id="swal-input2" class="form-control" style="min-height: 100px;">${postDescription}</textarea>
      </div>
    `,
    focusConfirm: false,
    showCancelButton: true,
    confirmButtonText: 'Update',
    cancelButtonText: 'Cancel',
    confirmButtonColor: '#28a745',
    cancelButtonColor: '#d33',
    preConfirm: () => {
      const title = document.getElementById('swal-input1').value;
      const description = document.getElementById('swal-input2').value;
      if (!title || !description) {
        Swal.showValidationMessage('Please fill both fields');
        return false;
      }
      return [title, description];
    },
  });

  if (formValues) {
    try {
      showLoader();
      const [updatedTitle, updatedDescription] = formValues;
      const { error } = await client
        .from('posts')
        .update({ title: updatedTitle, description: updatedDescription })
        .eq('id', postId);

      if (error) throw error;

      Swal.fire({
        icon: 'success',
        title: 'Success!',
        text: 'Your post has been updated',
        confirmButtonColor: '#28a745'
      });
      readMyPosts(); // Refresh the posts list
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: 'error',
        title: 'Update Failed',
        text: error.message,
        confirmButtonColor: '#d33'
      });
    } finally {
      hideLoader();
    }
  }
}

// ========== PAGE INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', () => {
  // Setup real-time validation on signup page
  setupRealTimeValidation();
  
  // Load posts based on current page
  if (window.location.pathname.includes('all-blogs.html')) {
    readAllPosts();
  } else if (window.location.pathname.includes('my-blogs.html')) {
    readMyPosts();
  }
  
  // Display user profile on protected pages (not on signup/login pages)
  if (!window.location.pathname.includes('index.html') && !window.location.pathname.includes('login.html')) {
    displayUserProfile();
  }
});

// Make functions globally accessible for HTML onclick handlers
window.deletePost = deletePost;
window.updatePost = updatePost;