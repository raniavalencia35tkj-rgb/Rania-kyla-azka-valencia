/**
 * Personal Vintage Portfolio JavaScript
 * Rania Kyla - Nuansa Coklat, Nude, dan Putih
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Year in Footer
  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // 2. Mobile Menu Toggle
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileMenuToggle && mobileNav) {
    mobileMenuToggle.addEventListener('click', () => {
      const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
      mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
      mobileNav.classList.toggle('open');
      mobileNav.setAttribute('aria-hidden', isExpanded);
    });

    mobileNavLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        mobileNav.setAttribute('aria-hidden', 'true');
      });
    });
  }

  // 3. Navigation Active State on Scroll
  const sections = document.querySelectorAll('section[id]');
  const desktopNavLinks = document.querySelectorAll('.main-nav .nav-link');
  const header = document.getElementById('header');

  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;

    // Header elevation on scroll
    if (scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll spy
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        desktopNavLinks.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });

        mobileNavLinks.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });

    // Floating Back to Top visibility
    const floatingBtn = document.getElementById('floatingBackToTop');
    if (floatingBtn) {
      if (scrollY > 380) {
        floatingBtn.classList.add('visible');
      } else {
        floatingBtn.classList.remove('visible');
      }
    }
  });

  // 4. "kenalan yuk!" Button Click Action -> Smooth scroll & focus to Profile
  const btnKenalan = document.getElementById('btnKenalan');
  if (btnKenalan) {
    btnKenalan.addEventListener('click', (e) => {
      e.preventDefault();
      const profileSection = document.getElementById('profil');
      if (profileSection) {
        profileSection.scrollIntoView({ behavior: 'smooth' });
        // Highlight active first tab
        const firstTab = document.getElementById('tab-siapa');
        if (firstTab) {
          firstTab.click();
        }
      }
    });
  }

  // 5. Interactive Profile Tabs (Siapa Saya, Hal-hal yang Disukai, Hobi)
  const tabButtons = document.querySelectorAll('.profile-tab-btn');
  const tabPanes = document.querySelectorAll('.profile-tab-pane');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetTab = button.getAttribute('data-tab');

      // Update button active states & aria
      tabButtons.forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      });
      button.classList.add('active');
      button.setAttribute('aria-selected', 'true');

      // Update pane active states
      tabPanes.forEach(pane => {
        pane.classList.remove('active');
      });

      const targetPane = document.getElementById(`pane-${targetTab}`);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });

  // 6. "Back to Tap" / "Back to Top" Buttons
  const backToTapBtn = document.getElementById('backToTapBtn');
  const floatingBackToTop = document.getElementById('floatingBackToTop');

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  if (backToTapBtn) {
    backToTapBtn.addEventListener('click', scrollToTop);
  }

  if (floatingBackToTop) {
    floatingBackToTop.addEventListener('click', scrollToTop);
  }

  // 7. Custom Photo Uploader (Allow user to preview their own picture)
  const customPhotoInput = document.getElementById('customPhotoInput');
  const profileImagePreview = document.getElementById('profileImagePreview');

  if (customPhotoInput && profileImagePreview) {
    customPhotoInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function (event) {
          profileImagePreview.style.opacity = '0';
          setTimeout(() => {
            profileImagePreview.src = event.target.result;
            profileImagePreview.style.opacity = '1';
          }, 200);
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // 8. Contact Form Validation and Submission
  const contactForm = document.getElementById('contactForm');
  const formSuccessMessage = document.getElementById('formSuccessMessage');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const namaLengkap = document.getElementById('namaLengkap');
      const alamatEmail = document.getElementById('alamatEmail');
      const perihalPesan = document.getElementById('perihalPesan');
      const isiPesan = document.getElementById('isiPesan');

      let isValid = true;

      // Validate Nama
      if (!namaLengkap.value.trim()) {
        showError(namaLengkap);
        isValid = false;
      } else {
        clearError(namaLengkap);
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!alamatEmail.value.trim() || !emailRegex.test(alamatEmail.value.trim())) {
        showError(alamatEmail);
        isValid = false;
      } else {
        clearError(alamatEmail);
      }

      // Validate Perihal
      if (!perihalPesan.value.trim()) {
        showError(perihalPesan);
        isValid = false;
      } else {
        clearError(perihalPesan);
      }

      // Validate Pesan
      if (!isiPesan.value.trim() || isiPesan.value.trim().length < 10) {
        showError(isiPesan);
        isValid = false;
      } else {
        clearError(isiPesan);
      }

      if (isValid) {
        const submitBtn = document.getElementById('submitBtn');
        const originalBtnHtml = submitBtn.innerHTML;

        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <span class="btn-text">Mengirimkan Pesan...</span>
          <i class="fa-solid fa-spinner fa-spin"></i>
        `;

        // Simulate network dispatch
        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHtml;

          contactForm.reset();
          if (formSuccessMessage) {
            formSuccessMessage.classList.add('active');
            formSuccessMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

            // Hide success notification after 8 seconds
            setTimeout(() => {
              formSuccessMessage.classList.remove('active');
            }, 8000);
          }
        }, 850);
      }
    });

    // Helper functions for validation errors
    function showError(inputElement) {
      const parent = inputElement.closest('.form-group');
      if (parent) {
        parent.classList.add('has-error');
      }
    }

    function clearError(inputElement) {
      const parent = inputElement.closest('.form-group');
      if (parent) {
        parent.classList.remove('has-error');
      }
    }

    // Clear error on input
    const inputs = contactForm.querySelectorAll('.vintage-input, .vintage-textarea');
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        clearError(input);
      });
    });
  }

  // 9. Synthesized Vintage Ambient Audio (Web Audio API)
  // Generates warm relaxing vintage record warmth and gentle acoustic tones
  const ambientSoundBtn = document.getElementById('ambientSoundBtn');
  let audioCtx = null;
  let isPlaying = false;
  let noiseNode = null;
  let filterNode = null;
  let gainNode = null;
  let chordInterval = null;

  if (ambientSoundBtn) {
    ambientSoundBtn.addEventListener('click', () => {
      if (!isPlaying) {
        startAmbientAudio();
      } else {
        stopAmbientAudio();
      }
    });
  }

  function startAmbientAudio() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!audioCtx) {
        audioCtx = new AudioContext();
      }

      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }

      // Generate soft vinyl noise / crackle
      const bufferSize = audioCtx.sampleRate * 2;
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        // Warm vinyl crackle simulation
        output[i] = (Math.random() > 0.998 ? (Math.random() * 0.4) : (white * 0.025));
      }

      noiseNode = audioCtx.createBufferSource();
      noiseNode.buffer = noiseBuffer;
      noiseNode.loop = true;

      filterNode = audioCtx.createBiquadFilter();
      filterNode.type = 'lowpass';
      filterNode.frequency.value = 1100;

      gainNode = audioCtx.createGain();
      gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);

      noiseNode.connect(filterNode);
      filterNode.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      noiseNode.start();

      // Gentle warm piano/chime notes in harmonic pentatonic chord
      playSoftNote(261.63); // C4
      setTimeout(() => playSoftNote(329.63), 1200); // E4
      setTimeout(() => playSoftNote(392.00), 2400); // G4

      chordInterval = setInterval(() => {
        if (!isPlaying) return;
        const notes = [261.63, 293.66, 329.63, 392.00, 440.00];
        const randomNote = notes[Math.floor(Math.random() * notes.length)];
        playSoftNote(randomNote);
      }, 3500);

      isPlaying = true;
      ambientSoundBtn.classList.add('playing');
      ambientSoundBtn.querySelector('.btn-tooltip').textContent = 'Hentikan Musik';
    } catch (err) {
      console.warn('Audio API tidak diizinkan atau tidak didukung pada browser ini:', err);
    }
  }

  function playSoftNote(frequency) {
    if (!audioCtx || !isPlaying) return;
    try {
      const osc = audioCtx.createOscillator();
      const noteGain = audioCtx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);

      noteGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      noteGain.gain.exponentialRampToValueAtTime(0.05, audioCtx.currentTime + 0.3);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 2.8);

      osc.connect(noteGain);
      noteGain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 3.0);
    } catch (e) {
      // Ignored if suspended
    }
  }

  function stopAmbientAudio() {
    isPlaying = false;
    if (chordInterval) clearInterval(chordInterval);
    if (noiseNode) {
      try {
        noiseNode.stop();
        noiseNode.disconnect();
      } catch (e) {}
    }
    ambientSoundBtn.classList.remove('playing');
    ambientSoundBtn.querySelector('.btn-tooltip').textContent = 'Musik Vintage';
  }
});
