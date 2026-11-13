import { createRouter, createWebHistory } from 'vue-router';
import store from '@/store';
import MainLayout from '@/layouts/MainLayout.vue'; 
import FaqList from '@/views/Faq/FaqList.vue';
import ReturnsList from '@/views/Faq/Returns/ReturnsList.vue';
import ReturnsDetail from '@/views/Faq/Returns/ReturnsDetail.vue';
import SeachOrders from '@/views/SearchOrders/Form.vue';
import ProductList from '@/views/Product/ProducList.vue';
import Checkout from '@/views/checkout/Checkout.vue';
import PaymentOnDelivery from '@/views/checkout/PaymentOnDelivery.vue';
import ProductDetail from '@/views/Product/ProductDetail.vue';
import References from '@/views/References/ReferencesList.vue';
import OrderDetail from '@/views/Order/OrderDetail.vue';
import UserArea from '@/views/UserArea/Area.vue';
import SeachProducts from '@/views/Search/SeachProducts.vue';
import ProductsSearchByCategory from '@/views/Search/ProductsSearchByCategory.vue';
import AccountEcommerce from '@/views/Account/Ecommerce.vue';
import SearchLead from '@/views/Leads/Search.vue';
import SearchUsers from '@/views/Users/Search.vue';
import Searchorders from '@/views/Order/Search.vue';
import Impact from '@/views/Impact/Impact.vue';
import Advanced from '@/views/Faq/Advanced.vue';
import StockView from '@/views/StockView.vue';
import KitsLandingPage from '@/views/LandingPage/KitsLandingPage.vue';
import AddProduct from '@/views/Product/AddProduct.vue';
import MultiCalendar from '@/views/MultiCalendar.vue';
import UserPermissionsPanel from '@/views/UserPermissions/Panel.vue';

const routes = [
  // Landing page independiente (sin MainLayout)
  {
    path: '/kits-para-pasar-al-siguiente-nivel',
    name: 'kits-landing-page',
    component: KitsLandingPage,
  },
  {   
    path: '/',
    component: MainLayout,    
    children: [
      {
        path: 'faq',
        component: FaqList,
      },
      {
        path: 'cambios-y-devoluciones',
        component: ReturnsList,    

      },
      {
        path: '/cambios-y-devoluciones/:id',
        name: 'cambios-y-devoluciones',
        component: ReturnsDetail,
      },
      {
        path: 'rastreo',
        name: 'rastreo',
        component: SeachOrders,
      },
      {
        path: 'checkout',
        name: 'checkout',
        component: Checkout,
      },
      {
        path:'checkout-pago-contra-entrega',
        name: 'checkout-pago-contra-entrega',
        component: PaymentOnDelivery,
      },
      
      {
        path: '/',
        name: 'product-list',
        component: ProductList,
      },
      { 
        path: '/:categorySlug/',
        name: 'products-by-category',
        component: ProductsSearchByCategory,       
      },  
      {
        path: '/:categorySlug/:productSlug',
        name: 'product-detail',
        component: ProductDetail,        
      },
      {
        path: 'referencias',
        name: 'referencias',
        component: References,        
      },
      {
        path: '/orden-compra/:id',
        name: 'order-detail',
        component: OrderDetail,        
      },
      {
        path: '/user-area/',
        name: 'user-area',
        component: UserArea,
        meta: { permission: 'user-area' },
      },
      {
        path: '/search/products/:q',
        name: 'search-product',
        component: SeachProducts,        
      },
      {
        path: '/account',
        name: 'ecommerce-user',
        component: AccountEcommerce,
        meta:{requiresAuth: true}
        
      },
      {
        path: '/search-leads/',
        name: 'search-lead',
        component: SearchLead,
        meta: { requiresAuth: true, permission: 'search-leads' },
      },
      {
        path: '/search-users/',
        name: 'search-users',
        component: SearchUsers,
        meta: { requiresAuth: true, permission: 'search-users' },
      },
      {
        path: '/search-orders/',
        name: 'search-orders',
        component: Searchorders,
        meta: { requiresAuth: true, permission: 'search-orders' },
      },
      {
        path: '/search-orders/:id',
        name: 'search-orders-with-id',
        component: Searchorders,
        meta: { requiresAuth: true, permission: 'search-orders' },
      },
      {
        path: 'impact',
        name: 'impact',
        component: Impact,
        meta: { permission: 'impact' },
      },
      {
        path: 'experiencia',
        name: 'experiencia',
        component: Advanced,
        meta: { permission: 'experiencia' },
      },
      {
        path: 'stock',
        name: 'stock',
        component: StockView,
        meta: { permission: 'stock' },
      },
      {
        path: 'agregar-producto',
        name: 'add-product',
        component: AddProduct,
        meta: { requiresAuth: true, permission: 'add-product' },
      },
      {
        path: 'multicalendar',
        name: 'multicalendar',
        component: MultiCalendar,
        meta: { permission: 'multicalendar' },
      },
      {
        path: 'user-permissions',
        name: 'user-permissions',
        component: UserPermissionsPanel,
        meta: { requiresAuth: true, permission: 'user-permissions' },
      },
      {
        path: '/ingresos',
        name: 'ingresos',
        component: () => import('@/views/Earnings/EarningsDashboard.vue'),
        meta: { requiresAuth: true, permission: 'ingresos' },
        redirect: '/ingresos/rendimiento',
        children: [
          {
            path: 'rendimiento',
            component: () => import('@/views/Earnings/Rendimiento.vue'),
          },
          {
            path: 'pendientes',
            component: () => import('@/views/Earnings/CobrosPendientes.vue'),
          },
          {
            path: 'recibidos',
            component: () => import('@/views/Earnings/CobrosRecibidos.vue'),
          },
        ],
      },
    ],

  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  }
});

router.beforeEach((to, from, next) => {
  const isAuthenticated = store.getters.isAuthenticated;
  const permissions = store.getters.permissions;

  if (to.meta.requiresAuth && !isAuthenticated) {
    return next('/');
  }

  if (to.meta.permission && !permissions.includes(to.meta.permission)) {
    return next('/');
  }

  next();
});

export default router;
