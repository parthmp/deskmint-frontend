<template>
	<section class="main-content">
    	<div class="card">
			
			<h1 class="text-2xl!" v-if="a_data.mode === 'create'">Create an invoice</h1>
			<h1 class="text-2xl!" v-if="a_data.mode === 'edit'">Edit invoice</h1>
			<BackButton></BackButton>
			<p v-if="data.locked && !data.cancelled" class="font-bold dark:text-red-400! text-red-500!">This invoice has payments attached to it, so you can not edit it.</p>
			<p v-if="data.locked && data.cancelled" class="font-bold dark:text-red-400! text-red-500!">This invoice has been cancelled, so you can not edit it.</p>
			<br>
			<client-create-edit-skeleton :blocks="3" v-if="!a_data.fetched"></client-create-edit-skeleton>
			<tabs :options="tab_options" :horizontal="true" :active_tab_index="a_data.active_tab_index" :disable_further="(a_data.mode !== 'edit')" @tab-changed="changedActiveTabValue" v-if="a_data.fetched">
				<template v-slot:tab-0>
					<invoice-page ref="invoice_page_validation" @validated="handleInvoicePageValidated"></invoice-page>
				</template>
				<template v-slot:tab-1>
					<div>
						<CustomFieldsRenderer :disabled="data.locked" v-model="a_data.custom_fields" @validated="handleCustomFieldsValidated" ref="custom_fields_tab_ref"></CustomFieldsRenderer>
					</div>
				</template>
				<template v-slot:tab-2>
					<SettingsTab :btn_disabled="a_data.btn_disabled" :disabled="data.locked" v-model:payment_gateway="a_data.payment_gateway" v-model:smart_credit_notes="a_data.enable_smart_credit_notes" v-model:send_invoice_in_email="a_data.send_invoice_in_email" v-model:gateways="a_data.gateways" @validated="handleSettingsValidated" ref="settings_tab_ref"></SettingsTab>
				</template>
			</tabs>
		</div>
	</section>
</template>
<style scoped>

</style>
<script lang="ts" setup>

	import { computed, nextTick, onMounted, onUnmounted, reactive, ref } from 'vue';
	import Tabs from '../UI/Tabs.vue';

	import SettingsTab from './blocks/SettingsTab.vue';

	import CustomFieldsRenderer from '../blocks/custom_fields_templates/CustomFieldsRenderer.vue';
	import api from '../../helpers/api';
	import { useInvoiceStore } from '../../composables/invoice/useInvoiceStore';
	import { useInvoiceProducts } from '../../composables/invoice/useInvoiceProducts';
	import InvoicePage from './blocks/InvoicePage.vue';
	import { useInvoiceReset } from '../../composables/invoice/useInvoiceReset';
	import { useRoute, useRouter } from 'vue-router';

	import ClientCreateEditSkeleton from '../skeletons/ClientCreateEditSkeleton.vue';
	import BackButton from '../blocks/BackButton.vue';
import common from '../../helpers/common.ts';
	

	interface InvoiceCreateEditInterface{
		active_tab_index : number,
		custom_fields : Array<object>,
		payment_gateway : {
			value:string,
			error:string
		},
		send_invoice_in_email: boolean,
		enable_smart_credit_notes: boolean,
		gateways: Array<string>,
		btn_disabled: boolean,
		mode: string,
		invoice_id: number,
		fetched: boolean,
		type: string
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
		custom_fields : [],
		payment_gateway : {
			value : '',
			error : ''
		},
		send_invoice_in_email : true,
		enable_smart_credit_notes : true,
		gateways : [],
		btn_disabled : false,
		mode : 'create',
		invoice_id : 0,
		fetched : false,
		type : ''
	});

	const { addNewProductRow } = useInvoiceProducts();

	const { reset } = useInvoiceReset();
	
	const custom_fields_tab_ref = ref<refType | null>(null);
	const settings_tab_ref = ref<refType | null>(null);
	const invoice_page_validation = ref<refType | null>(null);

	const fetchInitialData = async () : Promise<void> =>  {

		//done
		const response = await api.get('manage-invoices/fetch-initial-data', {
			params : {
				timezone : timezone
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
		a_data.gateways = response.data.gateways;

		
		if(a_data.mode === 'create'){
			addNewProductRow();
			a_data.fetched = true;
		}else{
			fetchInvoice(a_data.invoice_id);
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
	
	const handleSettingsValidated = async (is_valid: boolean) => {

		/**
		 * switch tabs by validating server side.
		 * also used to save and update invoices
		 * */
		//done
		a_data.btn_disabled = true;
		try{

			const post_settings = {
				payment_gateway : a_data.payment_gateway.value,
				send_invoice_in_email : a_data.send_invoice_in_email,
				enable_smart_credit_notes : a_data.enable_smart_credit_notes
			};
			
			const post_data = {
								data:data,
								custom_fields:a_data.custom_fields,
								settings : post_settings,
								timezone : timezone
							};

			if(a_data.mode === 'create'){
				await api.post('manage-invoices', post_data);
			}else{
				await api.patch('manage-invoices/'+a_data.invoice_id, post_data);
			}
			

			router.push(`/invoices/${a_data.type}`);
			
		}catch(e){
			a_data.active_tab_index = e.response.data.tab_switch;
		}finally{
			a_data.btn_disabled = false;
		}

	}

	const fetchInvoice = async (invoice_id : number) : Promise<void> => {

		//const timezone_offset_minutes = -(d.getTimezoneOffset());
		//done
		const response = await api.get('manage-invoices/'+invoice_id, {
			params : {
				timezone:timezone
			}
		});

		data.locked = response.data.locked;
		data.cancelled = response.data.cancelled;
		data.invoice_details.client.value = response.data.invoice.first_name + ' ' + response.data.invoice.last_name;
		data.invoice_details.client.client_id = response.data.invoice.client_id+'';
		data.invoice_details.currency_id = response.data.invoice.currency_id;
		data.invoice_details.currency_code = response.data.invoice.currency_code;
		//data.invoice_details.invoice_date.value = new Date(response.data.invoice.invoice_date.replace(' ', 'T') + 'Z');
		data.invoice_details.invoice_date.value = response.data.invoice.invoice_date;

		data.invoice_details.due_date.value = response.data.invoice.due_date;
		data.invoice_details.invoice_number.value = response.data.invoice.invoice_number;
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
				
				const saved = saved_values.find(s => s.invoices_custom_field_id === field.id);
				
				if(saved){
					if(saved.invoices_custom_field.custom_field_type.input_type === 'multiselect'){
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

		}, 10);

		a_data.payment_gateway.value = response.data.invoice.payment_gateway.toString();
		a_data.send_invoice_in_email = false;
		
		data.invoice_terms = response.data.invoice.invoice_terms;
		a_data.fetched = true;
		
		a_data.enable_smart_credit_notes = +response.data.invoice.smart_credit_notes === 1 ? true : false;
		

		
	}

const lastSegment = (segment : number) => computed(() => {
	const segments = route.path.split('/').filter(Boolean);
	return segments[segments.length - segment] || '';
});

onMounted(() => {
	data.locked = false;
	data.cancelled = false;
	if(route.path.includes('edit')){
		a_data.mode = 'edit';
		a_data.invoice_id = +route.params.id;
		a_data.type = lastSegment(3).value.toLocaleLowerCase();
	}else{
		a_data.type = lastSegment(2).value.toLocaleLowerCase();
	}
	fetchInitialData();
	
})

onUnmounted(() : void => {
	reset();
});

</script>