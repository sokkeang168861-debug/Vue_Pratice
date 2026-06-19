<template>
    <nav class="nav">
        <router-link to ="/" class='active'>Home</router-link>
        <router-link to="/about" class='active'>About</router-link>
        <router-link to="/project" class='active'>Project</router-link>
    </nav>
</template>

<script setup>

</script>

<style lang="scss" scoped>
.nav{
    display: flex;
    gap: 20px;
    padding: 20px;
    justify-content: center;
    gap: 200px;
    background-color: rgb(159, 188, 218);
}
.active{
   color: white;
    
}
</style>