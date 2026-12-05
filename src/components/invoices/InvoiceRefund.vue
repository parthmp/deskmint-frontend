<template>
	<section class="main-content">
    	<div class="card">
			<div>
				<h1 class="text-2xl!">Invoice refund</h1>
				<BackButton></BackButton>
				<InvoiceRefundSkeleton v-if="data.loading"></InvoiceRefundSkeleton>
				<div v-if="!data.loading">
					<p class="text-xl!">Invoice# : {{ data.fetched_invoice.invoice_number }} | Client : {{ data.fetched_invoice.client }} | Currency : {{ data.fetched_invoice.currency }} | Applied amount : {{ data.fetched_invoice.applied_amount }} | Total : {{ data.fetched_invoice.total }}</p>
					<label for="" class="flex gap-5 mt-5">
						<InputSwitch v-model="data.refund_full"></InputSwitch>
						<span @click="data.refund_full = !data.refund_full">Issue full refund</span>
					</label>

					<div v-if="!data.dropdown_loaded && !data.refund_full" class="h-[40px] animate-[pulse_1s_ease-in-out_infinite] bg-deskmint-loading rounded-lg w-full mt-5"></div>
					<div v-if="!data.refund_full && data.dropdown_loaded" class="mt-5">
						
						<input-select
							label="Select an entry" 
							:options="data.refund_options" 
							placeholder="Select an entry" 
							:required="true" 
							v-model="data.entry.value" 
							:error="data.entry.error"
							ref="entry_ref"
							@changed="handleRefundEntry"
						/>
						<form @submit.prevent="handleRefunds">

							<template v-for="(obj, z) in data.refund_form_data">
								<RefundRow v-model="data.refund_form_data[z]" @remove="handleRemove"></RefundRow>
							</template>

							
						</form>
						
					</div>

					<label for="" class="flex gap-5 mt-10">
						<InputSwitch v-model="data.send_email"></InputSwitch>
						<span @click="data.send_email = !data.send_email">Send refund email with credit note attached to the client</span>
					</label>

					<label for="" class="flex gap-5 mt-10">
						<InputSwitch v-model="data.make_api_calls"></InputSwitch>
						<span @click="data.make_api_calls = !data.make_api_calls">Make API calls to payment gateway for online payments</span>
					</label>
					
					<input-button :disabled="data.btn_disabled" btn_text="Save" icon="iconCheck" class="lg:float-end" @click="handleRefunds" />
					<div class="clear-both"></div>


				</div>
				
				
				<p class="text-xl! mt-5" v-if="data.issued_refunds.length === 0 && !data.loading_refunds">No refunds issued for this invoice yet</p>
				<p class="text-xl! mt-5" v-if="data.issued_refunds.length > 0 && !data.loading_refunds">Issued refunds for this invoice</p>
				<div v-if="data.issued_refunds.length > 0 && data.loading_refunds" class="h-[40px] animate-[pulse_1s_ease-in-out_infinite] bg-deskmint-loading rounded-lg w-full mt-10"></div>
				<SkeletonTable :table_only="true" :rows="5" v-if="data.issued_refunds.length > 0 && data.loading_refunds"></SkeletonTable>
				<Table v-if="data.issued_refunds.length > 0 && !data.loading_refunds">
					<template #headers>
						<tr class="sticky! w-full top-0">
							<th>ID</th>
							<th>Type</th>
							<th>Amount</th>
							<th>Currency</th>
							<th>Issued on</th>
						</tr>
					</template>
					<template #body>
						<tr v-for="(refund_log, z) in data.issued_refunds">
							<td>{{ refund_log.id }}</td>
							<td>{{ refund_log.type }}</td>
							<td>{{ refund_log.amount }}</td>
							<td>{{ refund_log.currency }}</td>
							<td>{{ refund_log.issued_on }}</td>
						</tr>
					</template>
				</Table>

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

import RefundRow from './blocks/RefundRow.vue';
import Decimal from 'decimal.js';
import { toastEvents } from '../../events/toastEvents.ts';
import InvoiceRefundSkeleton from '../skeletons/InvoiceRefundSkeleton.vue';
import Table from '../UI/Table.vue';
import common from '../../helpers/common.ts';
import SkeletonTable from '../skeletons/SkeletonTable.vue';

type rowObj = {
	value : number,
	text : string,
	meta : {
		id : number,
		amount: string,
		filled_amount: string,
		type : string,
		payment_gateway : string
	}
};

type RefundRowType = {
	id : number,
	type : string,
	currency : string,
	amount : string,
	issued_on : string
};

interface InvoiceRefundIF {
	invoice_id : number,
	fetched_invoice : {
		invoice_number : string,
		client: string,
		currency : string,
		applied_amount : string,
		total :string
	},
	loading : boolean,
	loading_refunds : boolean,
	refund_full : boolean,
	btn_disabled : boolean,
	dropdown_loaded: boolean,
	send_email: boolean,
	make_api_calls: boolean,
	refund_options_original : Array<rowObj>,
	refund_options_removed_ids : Array<number>,
	refund_options : Array<rowObj>,
	refund_form_data: Array<rowObj>,
	issued_refunds: Array<RefundRowType>,
	entry : {
		value : string,
		error : string
	}
}



const route = useRoute();

const data = reactive<InvoiceRefundIF>({
	invoice_id : 0,
	fetched_invoice : {
		invoice_number : '',
		client: '',
		currency : '',
		applied_amount : '',
		total : ''
	},
	loading : false,
	loading_refunds : false,
	refund_full : true,
	btn_disabled : false,
	dropdown_loaded: false,
	send_email: true,
	make_api_calls: true,
	refund_options_original : [],
	refund_options_removed_ids : [],
	refund_options : [],
	refund_form_data: [],
	issued_refunds: [],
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

const filterRefundOptionsForRemoved = () : void => {
	data.refund_options = data.refund_options_original.filter((obj) => !data.refund_options_removed_ids.includes(obj.value));
	data.entry.value = '';
}

const handleRefundEntry = (obj : rowObj) => {
	data.refund_form_data.push(obj);
	data.refund_options_removed_ids.push(obj.value);
	filterRefundOptionsForRemoved();
}

const fetchDropdownOptions = async () : Promise<void> => {

	try{
		data.dropdown_loaded = false;
		data.refund_form_data = [];
		const response = await api.get(`manage-invoices/refunds/fetch-dropdown-options/${data.invoice_id}`);
		data.dropdown_loaded = true;
		data.refund_options = response.data;
		data.refund_options_original = [...data.refund_options];
	}finally{
		
	}

}

const fetchRefunds = async () : Promise<void> => {

	data.loading_refunds = true;
	try{
		const response = await api.get(`manage-invoices/refunds/fetch-all-refunds/${data.invoice_id}`);
		data.issued_refunds = response.data;
		data.issued_refunds = data.issued_refunds.map(row => ({
			...row,
			issued_on: common.formatDate(row.issued_on),
		}));
		data.loading_refunds = false;
	}finally{
		
	}
}

const fetchInit = async () : Promise<void> => {

	data.loading = true;

	try{
		const response = await api.get(`manage-invoices/refunds/fetch-init/${data.invoice_id}`);
		data.fetched_invoice = response.data;
		data.loading = false;
		fetchRefunds();
	}finally{
		
	}
}

const handleRemove = (id:number) : void=> {
	const filtered = data.refund_options_removed_ids.filter(r_id => r_id !== id);
	data.refund_options_removed_ids = [...filtered];
	data.refund_form_data = data.refund_form_data.filter(obj => obj.value !== id);
	filterRefundOptionsForRemoved();
}

//validate
const validateRefunds = () : [boolean, string] => {

	if(!data.refund_full){

		if(data.refund_form_data.length === 0){
			return [false, `Please select at least one entry to refund from dropdown`];
		}
		
		for(let z = 0 ; z < data.refund_form_data.length ; z++){
			
			if(data.refund_form_data[z].meta.filled_amount === ''){
				return [false, `Please enter refund amount for #${data.refund_form_data[z].meta.id}`];
			}

			const filled_amount = new Decimal(data.refund_form_data[z].meta.filled_amount);
			const allowed_amount = new Decimal(data.refund_form_data[z].meta.amount);

			if(filled_amount.greaterThan(allowed_amount)){
				return [false, `Amount must not be greater than ${data.refund_form_data[z].meta.amount} for #${data.refund_form_data[z].meta.id}`];
			}

		}

	}

	return [true, ''];

}

const handleRefunds = async () : Promise<void> => {
	
	const [validated, error] = validateRefunds();

	if(!validated){
	
		toastEvents.emit('toast', {
			type : 'error',
			message : error
		});

		return ;
	}

	try{
		data.btn_disabled = true;
		const response = await api.post(`manage-invoices/refunds/issue/${data.invoice_id}`, {
			refund_full : data.refund_full,
			send_email : data.send_email,
			make_api_calls : data.make_api_calls,
			refund_entries : data.refund_form_data
		});

	}finally{
		data.btn_disabled = false;
	}

}

onMounted(() => {
	data.invoice_id = +route.params.id;
	fetchInit();
})

</script>