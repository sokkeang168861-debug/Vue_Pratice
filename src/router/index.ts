import {createRouter, createWebHistory} from "vue-router";
import HomeView from "@/views/HomeView.vue";
import About from "@/views/AboutView.vue";
import ProjectView from "@/views/ProjectView.vue";
import ProjectDetailView from "@/views/ProjectDetailView.vue";



const routes = [
  {
    name: "Homepage",
    path: "/",
    component: HomeView
  },
  {
    name: "AboutPage",
    path: "/about",
    component: About
  },
   {
    name: "ProjectViewPage",
    path: "/project",
    component: ProjectView
  },
  {
    name: "ProjectDetailPage",
    path: "/ProjectDetail/:id",
    component: ProjectDetailView
  },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});