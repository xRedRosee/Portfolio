import HomeView from '../views/HomeView.vue'
import ProjectDetailView from '../views/projects/project.vue'

export const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/projects/:project',
    name: 'project',
    component: ProjectDetailView,
  },
]
