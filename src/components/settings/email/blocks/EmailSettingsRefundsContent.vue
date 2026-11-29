<template>
	<div>
		
		<div v-if="data.loading">
			
			<div class="mt-[20px]">
				<div class="h-[150px] animate-[pulse_1s_ease-in-out_infinite] bg-deskmint-loading rounded-lg w-full"></div>
			</div>
			<div class="mt-[20px]">
				<div class="h-[150px] animate-[pulse_1s_ease-in-out_infinite] bg-deskmint-loading rounded-lg w-full"></div>
			</div>
		</div>
		<div v-if="!data.loading">
			
			<form @submit.prevent="saveEmailSettingsContent">
				
				<input-textarea v-model="data.email_content_invoice_refund" :rows="6" label="Email content to send for invoice refunds (Only {$client_first_name}, {$client_last_name}, {$invoice_number} and {$refunded_amount} available for this)" placeholder="Email content to send for invoice refunds"></input-textarea>
				<input-textarea v-model="data.email_content_payment_refund" :rows="6" label="Email content to send for payment refunds (Only {$client_first_name}, {$client_last_name}, {$payment_total} and {$refunded_amount} available for this)" placeholder="Email content to send for payment refunds"></input-textarea>
				
				<input-button class="lg:float-end" btn_text="Save" icon="IconCheck" :disabled="data.btn_disabled"></input-button>
				<div class="clear-both"></div>
			</form>
			
		</div>
	</div>
</template>
<script lang="ts" setup>
import { onMounted, reactive } from 'vue';

import InputTextarea from '../../../inputs/InputTextarea.vue';
import InputButton from '../../../inputs/InputButton.vue';
import api from '../../../../helpers/api.ts';

interface FetchedResponse{
	email_content_invoice_refund : string,
	email_content_payment_refund : string
}

interface EmailSettingsContentRefundsInterface{
	loading : boolean,
	btn_disabled : boolean,
	email_content_invoice_refund : string,
	email_content_payment_refund : string,
}

const data = reactive<EmailSettingsContentRefundsInterface>({
	loading : false,
	btn_disabled : false,
	email_content_invoice_refund: '',
	email_content_payment_refund: '',
});

const saveEmailSettingsContent = async () : Promise<void> => {

	data.btn_disabled = true;

	try{

		await api.post(`manage-email-settings-refunds`, {
			email_content_invoice_refund : data.email_content_invoice_refund,
			email_content_payment_refund : data.email_content_payment_refund
		});

	}finally{
		data.btn_disabled = false;
	}

}

const fetchEmailSettingsContent = async () : Promise<void> => {

	data.loading = true;

	try{
		
		const response = await api.get<FetchedResponse>('manage-email-settings-refunds');
	
		data.email_content_invoice_refund = response.data.email_content_invoice_refund;
		data.email_content_payment_refund = response.data.email_content_payment_refund;
		

	}finally{
		data.loading = false;
	}
	
}

onMounted(() => {
	fetchEmailSettingsContent();
});

</script>