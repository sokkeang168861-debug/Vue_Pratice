<template>
  <div>

    <section class="hero">
      <div class="hero-content">
        <h1>Yeang Sokkeang</h1>
        <h2>Full Stack Developer</h2>

        <p>
          A creative Full Stack Developer based in Phnom Penh specializing in
          responsive web applications.
        </p>

        <div class="hero-btns">
          <button class="btn primary">Hire Me</button>
          <button class="btn secondary">Contact Me</button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
</script>

<style scoped>
.page-title {
  text-align: center;
  margin-top: 20px;
  color: #1e293b;
}

.hero {
  min-height: 80vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
}

.hero-content {
  text-align: center;
  max-width: 700px;
}

.hero-content h1 {
  font-size: 3.5rem;
  color: #0f172a;
  margin-bottom: 10px;
}

.hero-content h2 {
  font-size: 1.8rem;
  color: #38bdf8;
  margin-bottom: 20px;
}

.hero-content p {
  font-size: 1.1rem;
  color: #64748b;
  line-height: 1.8;
  margin-bottom: 30px;
}

.hero-btns {
  display: flex;
  justify-content: center;
  gap: 15px;
}

.btn {
  padding: 12px 24px;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  font-size: 1rem;
  transition: 0.3s;
}

.primary {
  background: #38bdf8;
  color: white;
}

.primary:hover {
  background: #0ea5e9;
}

.secondary {
  background: white;
  color: #38bdf8;
  border: 2px solid #38bdf8;
}

.secondary:hover {
  background: #38bdf8;
  color: white;
}
</style>