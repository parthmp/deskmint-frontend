import { createWebHistory, createRouter } from 'vue-router';
import login from '../src/helpers/login';

import PanelLayout from './../src/components/PanelLayout.vue';
import Login from './../src/components/Login.vue';
import ForgotPassword from '../src/components/ForgotPassword.vue';
import ManageCompanies from '../src/components/ManageCompanies.vue';

import Dashboard from '../src/components/Dashboard.vue';
import Admins from '../src/components/admins/Admins.vue';
import AdminCreate from '../src/components/admins/AdminCreate.vue';
import AdminEdit from '../src/components/admins/AdminEdit.vue';

import ManageCustomFieldTypes from '../src/components/custom_fields/manage_types/ManageCustomFieldTypes.vue';
import ManageCustomFieldTypesCreate from '../src/components/custom_fields/manage_types/ManageCustomFieldTypesCreate.vue';
import ManageCustomFieldTypesEdit from '../src/components/custom_fields/manage_types/ManageCustomFieldTypesEdit.vue';

import ClientsCustomFields from '../src/components/custom_fields/Clients/ClientsCustomFields.vue';
import ClientsCustomFieldsCreateEdit from '../src/components/custom_fields/Clients/ClientsCustomFieldsCreateEdit.vue';

import InvoicesCustomFields from '../src/components/custom_fields/invoices/InvoicesCustomFields.vue';
import InvoicesCustomFieldsCreateEdit from '../src/components/custom_fields/invoices/InvoicesCustomFieldsCreateEdit.vue';

import Clients from '../src/components/clients/Clients.vue';
import ClientCreateEdit from '../src/components/clients/ClientCreateEdit.vue';
import ClientView from '../src/components/clients/ClientView.vue';

import Products from '../src/components/products/Products.vue';
import ProductsCreateEdit from '../src/components/products/ProductsCreateEdit.vue';

import InvoiceSettings from '../src/components/settings/invoice/InvoiceSettings.vue';
import NumbersInvoiceSettings from '../src/components/settings/invoice/blocks/NumbersInvoiceSettings.vue';
import GeneralInvoiceSettings from '../src/components/settings/invoice/blocks/GeneralInvoiceSettings.vue';
import ClientDetailsInvoiceSettings from '../src/components/settings/invoice/blocks/ClientDetailsInvoiceSettings.vue';

import CompanySettings from '../src/components/settings/company/CompanySettings.vue';
import DetailsCompanySettings from '../src/components/settings/company/blocks/DetailsCompanySettings.vue';
import AddressCompanySettings from '../src/components/settings/company/blocks/AddressCompanySettings.vue';
import LogoCompanySettings from '../src/components/settings/company/blocks/LogoCompanySettings.vue';
import DefaultsCompanySettings from '../src/components/settings/company/blocks/DefaultsCompanySettings.vue';
import AdditionalFieldsCompanySettings from '../src/components/settings/company/blocks/AdditionalFieldsCompanySettings.vue';
import CompanyDetailsInvoiceSettings from '../src/components/settings/invoice/blocks/CompanyDetailsInvoiceSettings.vue';
import CompanyAddressInvoiceSettings from '../src/components/settings/invoice/blocks/CompanyAddressInvoiceSettings.vue';
import InvoiceDetailsInvoiceSettings from '../src/components/settings/invoice/blocks/InvoiceDetailsInvoiceSettings.vue';
import ProductColumnsInvoiceSettings from '../src/components/settings/invoice/blocks/product_columns/ProductColumnsInvoiceSettings.vue';
import ProductColumnsDraggable from '../src/components/settings/invoice/blocks/product_columns/ProductColumnsDraggable.vue';
import ProductColumnsAdditionalFields from '../src/components/settings/invoice/blocks/product_columns/ProductColumnsAdditionalFields.vue';
import TotalFieldsInvoiceSettings from '../src/components/settings/invoice/blocks/TotalFieldsInvoiceSettings.vue';
import Invoices from '../src/components/invoices/Invoices.vue';
import InvoiceCreateEdit from '../src/components/invoices/InvoiceCreateEdit.vue';
import InvoiceView from '../src/components/invoices/InvoiceView.vue';

//const InvoiceCreateEdit = () => import('../src/components/invoices/InvoiceCreateEdit.vue');

import EmailSettingsRender from '../src/components/settings/email/EmailSettingsRender.vue';
import EmailSettingsContent from '../src/components/settings/email/blocks/EmailSettingsContent.vue';
import EmailSettingsReminders from '../src/components/settings/email/blocks/EmailSettingsReminders.vue';
import EmailSettingsSMTP from '../src/components/settings/email/blocks/EmailSettingsSMTP.vue';
import PaymentsSettingsRender from '../src/components/settings/payments/PaymentsSettingsRender.vue';
import PaymentSettingsPayPal from '../src/components/settings/payments/blocks/PaymentSettingsPayPal.vue';
import PaymentSettingsStripe from '../src/components/settings/payments/blocks/PaymentSettingsStripe.vue';
import PaymentSettingsGateways from '../src/components/settings/payments/blocks/PaymentSettingsGateways.vue';
import Transactions from '../src/components/transactions/Transactions.vue';
import TransactionView from '../src/components/transactions/TransactionView.vue';
import LoginSettings from '../src/components/settings/login/LoginSettings.vue';
import Credits from '../src/components/credits/Credits.vue';
import CreditsCreateEdit from '../src/components/credits/CreditsCreateEdit.vue';
import CreditView from '../src/components/credits/CreditView.vue';
import Payments from '../src/components/payments/payments/Payments.vue';
import PaymentTypes from '../src/components/payments/payment_types/PaymentTypes.vue';
import PaymentTypeCreateEdit from '../src/components/payments/payment_types/PaymentTypeCreateEdit.vue';
import Requests from '../src/components/payments/requests/Requests.vue';
import RequestCreateEdit from '../src/components/payments/requests/RequestCreateEdit.vue';
import CreditsApply from '../src/components/credits/CreditsApply.vue';
import PaymentsCreateEdit from '../src/components/payments/payments/PaymentsCreateEdit.vue';
import PaymentView from '../src/components/payments/payments/PaymentView.vue';
import PaymentsApply from '../src/components/payments/payments/PaymentsApply.vue';
import InvoiceManageCredits from '../src/components/invoices/InvoiceManageCredits.vue';
import InvoiceManagePayments from '../src/components/invoices/InvoiceManagePayments.vue';
import InvoicesArchived from '../src/components/invoices/InvoicesArchived.vue';
import RecurringInvoices from '../src/components/recurring_invoices/RecurringInvoices.vue';
import RecurringInvoiceCreateEdit from '../src/components/recurring_invoices/RecurringInvoiceCreateEdit.vue';
import EmailSettingsInvoiceContent from '../src/components/settings/email/blocks/EmailSettingsInvoiceContent.vue';
import EmailSettingsPaymentRequestsContent from '../src/components/settings/email/blocks/EmailSettingsPaymentRequestsContent.vue';
import EmailSettingsRecurringInvoiceContent from '../src/components/settings/email/blocks/EmailSettingsRecurringInvoiceContent.vue';
import RecurringInvoiceView from '../src/components/recurring_invoices/RecurringInvoiceView.vue';
import InvoiceRefund from '../src/components/invoices/InvoiceRefund.vue';
import EmailSettingsRefundsContent from '../src/components/settings/email/blocks/EmailSettingsRefundsContent.vue';

const routes = [
	{
		path: '/',
		component: Login,
		meta: { requires_auth: false }
	},
	{
		path: '/forgot-password',
		component: ForgotPassword,
		meta: { requires_auth: false }
	},
	{
		path: '/add-company',
		component: ManageCompanies,
		meta: { requires_auth: true }
	},
	{
		path: '/panel',
		component: PanelLayout,	
		children : [
			{
				path: '/panel',
				component: Dashboard,
				meta: { requires_auth: true }
			},
			{
				path:'/custom-fields/manage-field-types',
				component: ManageCustomFieldTypes,
				meta: { requires_auth: true }
			},
			{
				path:'/custom-fields/manage-field-types/create',
				component: ManageCustomFieldTypesCreate,
				meta: { requires_auth: true }
			},
			{
				path:'/custom-fields/manage-field-types/edit/:id',
				component: ManageCustomFieldTypesEdit,
				meta: { requires_auth: true }
			},
			{
				path:'/custom-fields/clients',
				component: ClientsCustomFields,
				meta: { requires_auth: true }
			},
			{
				path:'/custom-fields/clients/create',
				component: ClientsCustomFieldsCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path:'/custom-fields/clients/edit/:id',
				component: ClientsCustomFieldsCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path:'/custom-fields/invoices',
				component: InvoicesCustomFields,
				meta: { requires_auth: true }
			},
			{
				path:'/custom-fields/invoices/create',
				component: InvoicesCustomFieldsCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path:'/custom-fields/invoices/edit/:id',
				component: InvoicesCustomFieldsCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path:'/admins',
				component: Admins,
				meta: { requires_auth: true }
			},
			{
				path:'/admins/create',
				component: AdminCreate,
				meta: { requires_auth: true }
			},
			{
				path:'/admins/edit/:id',
				component: AdminEdit,
				meta: { requires_auth: true }
			},
			{
				path: '/clients',
				component: Clients,
				meta: { requires_auth: true }
			},
			{
				path: '/clients/create',
				component: ClientCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path: '/clients/edit/:id',
				component: ClientCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path: '/clients/view/:id',
				component: ClientView,
				meta: { requires_auth: true }
			},
			{
				path: '/products',
				component: Products,
				meta: { requires_auth: true }
			},
			{
				path: '/products/create',
				component: ProductsCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path: '/products/edit/:id',
				component: ProductsCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path: '/settings/invoice/general',
				component: InvoiceSettings,
				meta: { requires_auth: true },
				children : [
					{
						path: '/settings/invoice/general',
						component: GeneralInvoiceSettings,
						meta: { requires_auth: true }
					},
					{
						path: '/settings/invoice/numbers',
						component: NumbersInvoiceSettings,
						meta: { requires_auth: true }
					},
					{
						path: '/settings/invoice/client-details',
						component: ClientDetailsInvoiceSettings,
						meta: { requires_auth: true }
					},
					{
						path: '/settings/invoice/company-details',
						component: CompanyDetailsInvoiceSettings,
						meta: { requires_auth: true }
					},
					{
						path: '/settings/invoice/company-address',
						component: CompanyAddressInvoiceSettings,
						meta: { requires_auth: true }
					},
					{
						path: '/settings/invoice/invoice-details',
						component: InvoiceDetailsInvoiceSettings,
						meta: { requires_auth: true }
					},
					{
						path: '/settings/invoice/product-columns',
						component: ProductColumnsInvoiceSettings,
						meta: { requires_auth: true },
						children: [
							{
								path: '/settings/invoice/product-columns',
								component: ProductColumnsDraggable,
								meta: { requires_auth: true }
							},
							{
								path: '/settings/invoice/product-columns/additional-fields',
								component: ProductColumnsAdditionalFields,
								meta: { requires_auth: true }
							}
						]
					},
					{
						path: '/settings/invoice/total-fields',
						component: TotalFieldsInvoiceSettings,
						meta: { requires_auth: true }
					}
				]
			},
			{
				path: '/settings/login',
				component: LoginSettings,
				meta: { requires_auth: true }
			},
			{
				path: '/settings/company/details',
				component: CompanySettings,
				meta: { requires_auth: true },
				children : [
					{
						path: '/settings/company/details',
						component: DetailsCompanySettings,
						meta: { requires_auth: true }
					},
					{
						path: '/settings/company/address',
						component: AddressCompanySettings,
						meta: { requires_auth: true }
					},
					{
						path: '/settings/company/logo',
						component: LogoCompanySettings,
						meta: { requires_auth: true }
					},
					{
						path: '/settings/company/defaults',
						component: DefaultsCompanySettings,
						meta: { requires_auth: true }
					},
					{
						path: '/settings/company/additional-fields',
						component: AdditionalFieldsCompanySettings,
						meta: { requires_auth: true }
					}
					
					
				]
			},
			{
				path: '/invoices/invoices',
				component: Invoices,
				meta: { requires_auth: true }
			},
			{
				path: '/invoices/archived',
				component: InvoicesArchived,
				meta: { requires_auth: true }
			},
			{
				path: '/invoices/invoices/create',
				component: InvoiceCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path: '/invoices/invoices/edit/:id',
				component: InvoiceCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path: '/invoices/archived/edit/:id',
				component: InvoiceCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path: '/invoices/invoices/view/:id',
				component: InvoiceView,
				meta: { requires_auth: true }
			},
			{
				path: '/invoices/archived/view/:id',
				component: InvoiceView,
				meta: { requires_auth: true }
			},
			{
				path: '/invoices/invoices/manage-credits/:id',
				component: InvoiceManageCredits,
				meta: { requires_auth: true }
			},
			{
				path: '/invoices/archived/manage-credits/:id',
				component: InvoiceManageCredits,
				meta: { requires_auth: true }
			},
			{
				path: '/invoices/invoices/manage-payments/:id',
				component: InvoiceManagePayments,
				meta: { requires_auth: true }
			},
			{
				path: '/invoices/archived/manage-payments/:id',
				component: InvoiceManagePayments,
				meta: { requires_auth: true }
			},
			{
				path: '/invoices/invoices/refund/:id',
				component: InvoiceRefund,
				meta: { requires_auth: true }
			},
			{
				path: '/invoices/recurring',
				component: RecurringInvoices,
				meta: { requires_auth: true }
			},
			{
				path: '/invoices/recurring/create',
				component: RecurringInvoiceCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path: '/invoices/recurring/edit/:id',
				component: RecurringInvoiceCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path: '/invoices/recurring/view/:id',
				component: RecurringInvoiceView,
				meta: { requires_auth: true }
			},
			{
				path: '/credits',
				component: Credits,
				meta: { requires_auth: true }
			},
			{
				path: '/credits/create',
				component: CreditsCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path: '/credits/edit/:id',
				component: CreditsCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path: '/credits/view/:id',
				component: CreditView,
				meta: { requires_auth: true }
			},
			{
				path: '/credits/apply/:id',
				component: CreditsApply,
				meta: { requires_auth: true }
			},
			{
				path: '/payments/payments',
				component: Payments,
				meta: { requires_auth: true }
			},
			{
				path: '/payments/payments/create',
				component: PaymentsCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path: '/payments/payments/edit/:id',
				component: PaymentsCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path: '/payments/payments/view/:id',
				component: PaymentView,
				meta: { requires_auth: true }
			},
			{
				path: '/payments/payments/apply/:id',
				component: PaymentsApply,
				meta: { requires_auth: true }
			},
			{
				path: '/payments/requests',
				component: Requests,
				meta: { requires_auth: true }
			},
			{
				path: '/payments/requests/create',
				component: RequestCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path: '/payments/requests/edit/:id',
				component: RequestCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path: '/payments/types',
				component: PaymentTypes,
				meta: { requires_auth: true }
			},
			{
				path: '/payments/types/create',
				component: PaymentTypeCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path: '/payments/types/edit/:id',
				component: PaymentTypeCreateEdit,
				meta: { requires_auth: true }
			},
			{
				path: '/transactions',
				component: Transactions,
				meta: { requires_auth: true }
			},
			{
				path: '/transactions/view/:id',
				component: TransactionView,
				meta: { requires_auth: true }
			},
			{
				path: '/settings/email/invoices',
				component: EmailSettingsRender,
				meta: { requires_auth: true },
				children : [
					{
						path:  '/settings/email/invoices',
						component: EmailSettingsInvoiceContent,
						meta: { requires_auth: true }
					},
					{
						path:  '/settings/email/recurring-invoices',
						component: EmailSettingsRecurringInvoiceContent,
						meta: { requires_auth: true }
					},
					{
						path:  '/settings/email/payment-requests',
						component: EmailSettingsPaymentRequestsContent,
						meta: { requires_auth: true }
					},
					{
						path:  '/settings/email/refunds',
						component: EmailSettingsRefundsContent,
						meta: { requires_auth: true }
					},
					{
						path:  '/settings/email/reminders',
						component: EmailSettingsReminders,
						meta: { requires_auth: true }
					},
					{
						path:  '/settings/email/smtp',
						component: EmailSettingsSMTP,
						meta: { requires_auth: true }
					}
				]
			},
			{
				path: '/settings/payments/integrations',
				component: PaymentsSettingsRender,
				meta: { requires_auth: true },
				children : [
					{
						path:  '/settings/payments/integrations',
						component: PaymentSettingsGateways,
						meta: { requires_auth: true }
					},
					{
						path:  '/settings/payments/integrations/paypal',
						component: PaymentSettingsPayPal,
						meta: { requires_auth: true }
					},
					{
						path:  '/settings/payments/integrations/stripe',
						component: PaymentSettingsStripe,
						meta: { requires_auth: true }
					}
					
				]
			}
		]
	}
	
]
const router = createRouter({
	history: createWebHistory(),
	routes,
})

router.beforeEach(async (to, from, next) => {

	let logged_in = await login.isLoggedIn();

	if(!logged_in && to.meta.requires_auth){
		return next('/');
	}

	if(logged_in && !to.meta.requires_auth){
		return next('/panel');
	}
	
	next();
});

export default router;