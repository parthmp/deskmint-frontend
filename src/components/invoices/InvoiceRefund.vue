<template>
	<section class="main-content">
    	<div class="card">
			<div>
				<h1 class="text-2xl!">Invoice refund</h1>
				<BackButton></BackButton>
				<div v-if="!data.loading">
					<p class="text-xl!">Invoice# : {{ data.fetched_invoice.invoice_number }} | Client : {{ data.fetched_invoice.client }} | Currency : {{ data.fetched_invoice.currency }} | Applied amount : {{ data.fetched_invoice.applied_amount }} | Total : {{ data.fetched_invoice.total }}</p>
					<label for="" class="flex gap-5 mt-5">
						<InputSwitch v-model="data.refund_full"></InputSwitch>
						<span @click="data.refund_full = !data.refund_full">Issue full refund</span>
					</label>

					<div v-if="!data.refund_full && data.dropdown_loaded" class="mt-5">
						<input-select
							label="Select an entry" 
							:options="data.refund_options" 
							placeholder="Select an entry" 
							:required="true" 
							v-model="data.entry.value" 
							:error="data.entry.error"
							ref="entry_ref"
						/>
					</div>
					
					

					
					<input-button :disabled="data.btn_disabled" btn_text="Save" icon="iconCheck" class="lg:float-end" />
					<div class="clear-both"></div>

				</div>
				
				
			</div>
		</div>
	</section>
</template>
<script lang="ts" setup>
import { onMounted, reactive, watch } from 'vue';
import BackButton from '../blocks/BackButton.vue';
import InputSwitch from '../inputs/InputSwitch.vue';
import InputButton from '../inputs/InputButton.vue';
import InputSelect from '../inputs/InputSelect.vue';
import { useRoute } from 'vue-router';
import api from '../../helpers/api.ts';

const route = useRoute();


const data = reactive({
	invoice_id : 0,
	fetched_invoice : {
		invoice_number : '',
		client: '',
		currency : '',
		applied_amount : '',
		total : ''
	},
	loading : false,
	refund_full : true,
	btn_disabled : false,
	dropdown_loaded: false,
	refund_options : [],
	entry : {
		value : '',
		error : 'Select an entry to refund'
	}
});

watch(() => data.refund_full, () => {
	if(!data.refund_full){
		fetchDropdownOptions();
	}
});

const fetchDropdownOptions = async () : Promise<void> => {

	try{
		const response = await api.get(`manage-invoices/refunds/fetch-dropdown-options/${data.invoice_id}`);
		data.dropdown_loaded = true;
	}finally{
		
	}

}

const fetchInit = async () : Promise<void> => {

	data.loading = true;

	try{
		const response = await api.get(`manage-invoices/refunds/fetch-init/${data.invoice_id}`);
		data.fetched_invoice = response.data;
		data.loading = false;
	}finally{
		
	}
	

}

onMounted(() => {
	data.invoice_id = +route.params.id;
	fetchInit();
})

</script>