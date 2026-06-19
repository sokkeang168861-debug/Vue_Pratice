<template>
  <div>
    <h1>About page</h1>

    <section>
      <h2>About Me</h2>

      <p>
        I'm a dedicated student web developer at Passerelles Numériques Cambodia.
      </p>

      <p>
        Through hands-on projects and collaborative learning, I've developed
        strong front-end and back-end skills.
      </p>

      <h2>Education</h2>

      <p>
        <strong>Passerelles Numériques Cambodia</strong><br />
        Web Development Program (2025 - Present)
      </p>
    </section>
  </div>
</template>

<script setup>
</script>

<style lang="scss" scoped>
div {
  max-width: 800px;
  margin: 60px auto;
  padding: 30px;
  font-family: Arial, Helvetica, sans-serif;
  color: #333;
}

h1 {
  font-size: 32px;
  text-align: center;
  margin-bottom: 30px;
  color: #1f2937;
}

section {
  background: #ffffff;
  padding: 25px;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
}

h2 {
  font-size: 22px;
  margin-top: 20px;
  margin-bottom: 10px;
  color: #2563eb;
}

p {
  font-size: 16px;
  line-height: 1.6;
  margin-bottom: 12px;
}

strong {
  color: #111827;
}

section:hover {
  transform: translateY(-2px);
  transition: 0.3s ease;
}
</style>
