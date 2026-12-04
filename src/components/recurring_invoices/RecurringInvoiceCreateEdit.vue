<template>
	<section class="main-content">
    	<div class="card">
			
			<h1 class="text-2xl!" v-if="a_data.mode === 'create'">Create recurring invoice</h1>
			<h1 class="text-2xl!" v-if="a_data.mode === 'edit'">Edit recurring invoice</h1>
			<BackButton></BackButton>
			<br v-if="!a_data.settings_tab.disabled">
			<p v-if="a_data.settings_tab.disabled" class="mb-4 font-bold text-red-600! dark:text-red-400!">{{ a_data.locked_message }}</p>
			<client-create-edit-skeleton :blocks="3" v-if="!a_data.fetched"></client-create-edit-skeleton>
			<tabs :options="tab_options" :horizontal="true" :active_tab_index="a_data.active_tab_index" :disable_further="(a_data.mode !== 'edit')" @tab-changed="changedActiveTabValue" v-if="a_data.fetched">
				<template v-slot:tab-0>
					<invoice-page ref="invoice_page_validation" :type="a_data.type" @validated="handleInvoicePageValidated"></invoice-page>
				</template>
				<template v-slot:tab-1>
					<div>
						<CustomFieldsRenderer :disabled="data.locked" v-model="a_data.custom_fields" @validated="handleCustomFieldsValidated" ref="custom_fields_tab_ref"></CustomFieldsRenderer>
					</div>
				</template>
				<template v-slot:tab-2>
					<SettingsTab v-model="a_data.settings_tab" ref="settings_tab_ref" @validated="submitRecurringInvoice"></SettingsTab>
				</template>
			</tabs>
		</div>
	</section>
</template>
<style scoped>

</style>
<script lang="ts" setup>

import { nextTick, onMounted, onUnmounted, reactive, ref, watch } from 'vue';
import Tabs from '../UI/Tabs.vue';

import CustomFieldsRenderer from '../blocks/custom_fields_templates/CustomFieldsRenderer.vue';
import api from '../../helpers/api';
import { useInvoiceStore } from '../../composables/invoice/useInvoiceStore';
import { useInvoiceProducts } from '../../composables/invoice/useInvoiceProducts';
import InvoicePage from '../invoices/blocks/InvoicePage.vue';
import { useInvoiceReset } from '../../composables/invoice/useInvoiceReset';
import { useRoute, useRouter } from 'vue-router';

import ClientCreateEditSkeleton from '../skeletons/ClientCreateEditSkeleton.vue';
import BackButton from '../blocks/BackButton.vue';
import common from '../../helpers/common.ts';
import SettingsTab from './SettingsTab.vue';
import type { TextFieldType } from '../../types/InputTypes.ts';

type SettingsTab = {
	payment_gateways : Array<{text : string, value : number}>,
	frequencies : Array<{text : string, value : number}>,
	payment_types : Array<{text : string, value : number}>,
	disabled: boolean,
	payment_gateway: TextFieldType,
	frequency: TextFieldType,
	payment_type: TextFieldType,
	custom_frequency: TextFieldType,
	subscription_start_datetime: {
		value: string | Date | null,
		error: string
	},
	mode : string,
	custom_frequency_value : number,
	none_gateway_value : number,
	mark_invoices_paid: boolean,
	send_email: boolean,
	send_email_for_invoice: boolean,
	start_subscription: boolean,
	smart_credit_notes: boolean,
	show_smart_credit_notes_popup: boolean,
	total_changed: boolean,
	show_start_subscription: boolean,
	btn_disabled: boolean,
	show_custom : boolean,
	modified_charge_customer : boolean,
	original_frequency : number,
	original_frequency_days : number,
	is_stripe_active : boolean,
	modified : boolean
};


interface InvoiceCreateEditInterface{
	active_tab_index : number,
	locked_message : string,
	custom_fields : Array<object>,
	payment_gateway : {
		value:string,
		error:string
	},
	send_invoice_in_email: boolean,
	gateways: Array<string>,
	btn_disabled: boolean,
	mode: string,
	recurring_invoice_id: number,
	fetched: boolean,
	type: string,
	original_total: string,
	settings_tab : SettingsTab
}

type refType = {
	isValid: () => boolean,
	validateFields: () => boolean,
	validateSettings: () => boolean,
};

const router = useRouter();
const route = useRoute();


const tab_options : Array<string> = ['Invoice Details', 'Custom Fields', 'Settings'];

const data = useInvoiceStore();

const timezone = common.getTimezoneString();

const a_data = reactive<InvoiceCreateEditInterface>({
	active_tab_index: 0,
	locked_message : '',
	custom_fields : [],
	payment_gateway : {
		value : '',
		error : ''
	},
	send_invoice_in_email : true,
	gateways : [],
	btn_disabled : false,
	mode : 'create',
	recurring_invoice_id : 0,
	fetched : false,
	type : '',
	original_total : '',
	settings_tab : {
		payment_gateways : [],
		frequencies : [],
		payment_types : [],
		disabled: false,
		payment_gateway: {
			value : '',
			error : ''
		},
		frequency: {
			value : '',
			error: ''
		},
		payment_type: {
			value : '',
			error: ''
		},
		custom_frequency:  {
			value : '',
			error: ''
		},
		subscription_start_datetime : {
			value : '',
			error: ''
		},
		mode : 'create',
		custom_frequency_value : 0,
		none_gateway_value : 0,
		mark_invoices_paid: false,
		send_email: true,
		send_email_for_invoice: true,
		start_subscription: false,
		smart_credit_notes: true,
		show_smart_credit_notes_popup : false,
		show_start_subscription: false,
		btn_disabled: false,
		show_custom : false,
		modified_charge_customer : true,
		original_frequency : 0,
		original_frequency_days : 0,
		is_stripe_active : false,
		total_changed : false,
		modified : false
	}
});

const { addNewProductRow } = useInvoiceProducts();

const { reset } = useInvoiceReset();

const custom_fields_tab_ref = ref<refType | null>(null);
const settings_tab_ref = ref<refType | null>(null);
const invoice_page_validation = ref<refType | null>(null);


watch(() => a_data?.settings_tab?.frequency?.value, () => {
	a_data.settings_tab.show_custom = false;
	if(+a_data.settings_tab.frequency.value === +a_data.settings_tab.custom_frequency_value){
		a_data.settings_tab.show_custom = true;
	}
});

watch(() => a_data?.settings_tab?.payment_gateway?.value, () => {
	a_data.settings_tab.show_start_subscription = false;
	if(+a_data.settings_tab.payment_gateway.value === +a_data.settings_tab.none_gateway_value){
		a_data.settings_tab.show_start_subscription = true;
	}

});

watch(() => data.global_total, () => {
	a_data.settings_tab.modified = false;
	if(data.global_total.toString() !== a_data.original_total.toString() && a_data.mode === 'edit' && a_data.settings_tab.is_stripe_active){
		a_data.settings_tab.modified = true;
	}
});

watch(() => a_data.settings_tab.frequency.value, () => {
	a_data.settings_tab.modified = false;
	if(+a_data.settings_tab.frequency.value !== +a_data.settings_tab.original_frequency && a_data.mode === 'edit' && a_data.settings_tab.is_stripe_active){
		a_data.settings_tab.modified = true;
	}
});


watch(() => a_data.settings_tab.custom_frequency.value, () => {
	a_data.settings_tab.modified = false;
	if(+a_data.settings_tab.custom_frequency.value !== +a_data.settings_tab.original_frequency_days && a_data.mode === 'edit' && a_data.settings_tab.is_stripe_active){
		a_data.settings_tab.modified = true;
	}
});

const fetchInitialData = async () : Promise<void> =>  {

	//done
	const response = await api.get('manage-recurring-invoices/fetch-initial-data', {
		params : {
			timezone : timezone,
			type : 'recurring'
		}
	});

	data.invoice_details.invoice_number.value = response.data.invoice_number;
	data.product_columns = response.data.product_columns;
	
	data.product_columns_slices.push(data.product_columns.slice(0, 6));
	if(data.product_columns.length > 6){
		data.product_columns_slices.push(data.product_columns.slice(6, 10));
	}

	// if(data.product_columns.length > 9){
	// 	data.product_columns_slices.push(data.product_columns.slice(8, 1));
	// }

	a_data.custom_fields = response.data.custom_fields;
	//a_data.gateways = response.data.gateways;
	a_data.settings_tab.payment_gateways = response.data.gateways;
	a_data.settings_tab.frequencies = response.data.frequencies;
	a_data.settings_tab.custom_frequency_value = response.data.custom_frequency_value;
	a_data.settings_tab.none_gateway_value = response.data.none_gateway_value;
	a_data.settings_tab.payment_types = response.data.payment_types;

	
	if(a_data.mode === 'create'){
		addNewProductRow();
		a_data.fetched = true;
	}else{
		fetchRecurringInvoice(a_data.recurring_invoice_id);
	}

}



const changedActiveTabValue = (tab_index: number) => {
	
	if(tab_index === 0){
		nextTick(() => {
			invoice_page_validation.value?.isValid() ?? false;
		});
	} else if(tab_index === 1){
		nextTick(() => {
			custom_fields_tab_ref.value?.validateFields() ?? false;
		});
	} else if(tab_index === 2){
		nextTick(() => {
			settings_tab_ref.value?.validateSettings() ?? false;
		});
	}

	a_data.active_tab_index = tab_index;
}

const handleCustomFieldsValidated = (is_valid: boolean) => {
	if(is_valid){
		a_data.active_tab_index = 2;
	}
}

const handleInvoicePageValidated = (is_valid: boolean) : void => {
	if(is_valid){
		a_data.active_tab_index = 1;
	}
}

const submitRecurringInvoice = async () : Promise<void> => {

	a_data.settings_tab.btn_disabled = true;
	try{

		const post_settings = {
			payment_gateway : a_data.settings_tab.payment_gateway.value,
			frequency : a_data.settings_tab.frequency.value,
			custom_frequency_days : a_data.settings_tab.custom_frequency.value,
			send_email : a_data.settings_tab.send_email,
			smart_credit_notes : a_data.settings_tab.smart_credit_notes,
			send_email_for_invoice : a_data.settings_tab.send_email_for_invoice,
			mark_invoices_paid : a_data.settings_tab.mark_invoices_paid,
			payment_type : a_data.settings_tab.payment_type.value,
			charge_now : a_data.settings_tab.modified_charge_customer,
			subscription_start_datetime : a_data.settings_tab.subscription_start_datetime.value
		};
		
		const post_data = {
							data:data,
							custom_fields:a_data.custom_fields,
							settings : post_settings,
							timezone : timezone
						};

		if(a_data.mode === 'create'){
			await api.post('manage-recurring-invoices', post_data);
		}else{
			await api.patch('manage-recurring-invoices/'+a_data.recurring_invoice_id, post_data);
		}
		

		router.push(`/invoices/recurring`);
		
	}catch(e){
		a_data.active_tab_index = e.response.data.tab_switch;
	}finally{
		a_data.settings_tab.btn_disabled = false;
	}

}


const fetchRecurringInvoice = async (recurring_invoice_id : number) : Promise<void> => {

	//const timezone_offset_minutes = -(d.getTimezoneOffset());
	//done
	const response = await api.get('manage-recurring-invoices/'+recurring_invoice_id, {
		params : {
			timezone:timezone
		}
	});

	const rd = response.data;

	data.locked = response.data.locked;
	
	data.client_locked = rd.locked_client;
	a_data.settings_tab.disabled = data.locked;
	a_data.settings_tab.mode = a_data.mode;

	a_data.settings_tab.payment_gateway.value = rd.invoice.payment_gateway;
	a_data.settings_tab.frequency.value = rd.invoice.frequency;
	a_data.settings_tab.original_frequency = rd.invoice.frequency;
	a_data.settings_tab.payment_type.value = rd.invoice.payment_type_id;
	a_data.settings_tab.send_email = false;
	a_data.settings_tab.send_email_for_invoice = rd.invoice.send_invoice_email;
	a_data.settings_tab.subscription_start_datetime.value = rd.invoice.next_invoice_on;
	a_data.settings_tab.custom_frequency.value = '1';
	if(+rd.invoice.custom_frequency_days > 0){
		a_data.settings_tab.custom_frequency.value = rd.invoice.custom_frequency_days.toString();
	}
	a_data.settings_tab.show_custom = rd.show_custom;
	a_data.settings_tab.original_frequency_days = rd.invoice.custom_frequency_days;
	a_data.settings_tab.is_stripe_active = rd.is_stripe_active;
	a_data.settings_tab.mark_invoices_paid = +rd.invoice.mark_paid_automatically === 1 ? true : false;
	a_data.settings_tab.smart_credit_notes = +rd.invoice.smart_credit_notes === 1 ? true : false;
	
	//a_data.settings_tab.subscription_start_datetime.value = rd.invoice.payment_type;
	

	

	a_data.locked_message = response.data.locked_message;

	data.cancelled = response.data.cancelled;
	data.invoice_details.client.value = response.data.invoice.first_name + ' ' + response.data.invoice.last_name;
	data.invoice_details.client.client_id = response.data.invoice.client_id+'';
	data.invoice_details.currency_id = response.data.invoice.currency_id;
	data.invoice_details.currency_code = response.data.invoice.currency_code;
	//data.invoice_details.invoice_date.value = new Date(response.data.invoice.invoice_date.replace(' ', 'T') + 'Z');
	data.invoice_details.invoice_date.value = response.data.invoice.invoice_date;

	data.invoice_details.po_number = response.data.invoice.po_number;
	data.invoice_details.global_discount_type = (response.data.invoice.discount_type === 1) ? 'percentage' : 'amount';

	const product_rows = response.data.product_rows;
	
	setTimeout(() => {
		
		data.invoice_details.global_discount = response.data.invoice.discount;
		data.global_discount_amount = response.data.invoice.discount_amount;

		product_rows.forEach(ele => {
			addNewProductRow(ele);
		});
		
		const saved_values = response.data.custom_fields; // raw edit values
		
		a_data.custom_fields = a_data.custom_fields.map(field => {
			
			const saved = saved_values.find(s => s.recurring_invoices_custom_field_id === field.id);
			
			if(saved){
				if(saved.recurring_invoices_custom_field.custom_field_type.input_type === 'multiselect'){
					field.value = JSON.parse(saved.field_value);
				}else{
					field.value = saved.field_value;
				}
				
			}
			return field;
		});

		data.global_subtotal = response.data.invoice.subtotal;
		data.global_total = response.data.invoice.total;
		data.global_tax_amount = response.data.invoice.tax_amount;
		a_data.original_total = response.data.invoice.total;

	}, 10);

	a_data.payment_gateway.value = response.data.invoice.payment_gateway.toString();
	a_data.send_invoice_in_email = false;
	
	data.invoice_terms = response.data.invoice.invoice_terms;
	a_data.fetched = true;
	
}


onMounted(() => {

	a_data.settings_tab.subscription_start_datetime.value = new Date();
	data.client_locked = false;
	a_data.type = 'recurring';
	data.locked = false;
	data.cancelled = false;
	if(route.path.includes('edit')){
		a_data.mode = 'edit';
		a_data.recurring_invoice_id = +route.params.id;
	}
	fetchInitialData();
	
})

onUnmounted(() : void => {
	reset();
});

</script>