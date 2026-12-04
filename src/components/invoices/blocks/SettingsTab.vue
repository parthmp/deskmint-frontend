<template>
	<div>
		<form @submit.prevent="handleSubmit">
			<input-select
				label="Payment gateway" 
				:options="payment_gateways" 
				placeholder="Select payment gateway" 
				:required="true" 
				:disabled="data.local_disabled"
				v-model="payment_gateway.value" 
				:error="payment_gateway.error"
				ref="payment_method_ref"
			/>
			<br>
			<span v-if="!data.local_disabled" class="flex gap-5 items-center">
				<input-switch v-model="send_invoice_in_email" />
				<span @click.prevent="send_invoice_in_email = !send_invoice_in_email">
					Send email with invoice
				</span>
			</span>
			<br>
			<span v-if="!data.local_disabled" class="flex gap-5">
				<input-switch v-model="smart_credit_notes" />
				<span>
					<p @click.prevent="smart_credit_notes = !smart_credit_notes">Enable smart credit notes for this invoice</p>
					<a href="javascript:;" class="block mt-2" @click="data.show_smart_credit_notes_popup = true">Whats this?</a>
				</span>
				
			</span>
			
			<input-button v-if="!data.local_disabled" :disabled="data.btn_disabled_local" btn_text="Save" icon="iconCheck" class="lg:float-end" />
			<div class="clear-both"></div>
		</form>
		<SmartCreditNotePopup v-model="data.show_smart_credit_notes_popup"></SmartCreditNotePopup>
	</div>
</template>

<script lang="ts" setup>

	import { onMounted, reactive, ref, watch } from 'vue';
	import InputButton from '../../inputs/InputButton.vue';
	import InputSwitch from '../../inputs/InputSwitch.vue';
	import InputSelect from '../../inputs/InputSelect.vue';
	import SmartCreditNotePopup from '../../blocks/SmartCreditNotePopup.vue';


	interface InputComponent {
		validate: () => boolean
	}

	// Use defineModel for two-way binding
	const payment_gateway = defineModel('payment_gateway', { required: true });
	const gateways = defineModel('gateways', { required: false });
	const send_invoice_in_email = defineModel('send_invoice_in_email', { 
		default: true 
	});

	const smart_credit_notes = defineModel('smart_credit_notes', { 
		default: true 
	});

	const data = reactive({
		btn_disabled_local : false,
		local_disabled : false,
		show_smart_credit_notes_popup: false
	});

	const props = defineProps({
		btn_disabled : {
			type:Boolean
		},
		disabled : {
			type : Boolean
		}
	});

	// Emit for validation result
	const emit = defineEmits<{
		(e: 'validated', is_valid: boolean): void
	}>();

	const payment_method_ref = ref<InputComponent | null>(null);

	const payment_gateways = [
		// {
		// 	text: 'Cash',
		// 	value: 'cash'
		// },
		// {
		// 	text: 'Net Banking',
		// 	value: 'net_banking'
		// },
		...gateways.value
	];

	watch(() => props.btn_disabled, () => {
		data.btn_disabled_local = props.btn_disabled ?? false;
	});

	watch(props.disabled, () => {
		if(props.disabled){
			data.local_disabled = true;
		}else{
			data.local_disabled = false;
		}
	});

	watch(() => payment_gateway.value.value, () => {
		payment_gateway.value.error = '';

		if(!payment_method_ref.value?.validate()){
			payment_gateway.value.error = 'Please select a payment gateway';
		}
	});

	const validateSettings = (): boolean => {
		payment_gateway.value.error = '';
		
		if(!payment_method_ref.value?.validate()){
			
			payment_gateway.value.error = 'Please select a payment gateway';
			return false;
		}
		
		return true;
	}

	const handleSubmit = () => {
		const is_valid = validateSettings();
		emit('validated', is_valid);
	}

	onMounted(() => {
		if(props.disabled){
			data.local_disabled = true;
		}else{
			data.local_disabled = false;
		}
	});

	// Expose validation method so parent can call it
	defineExpose({ 
		validateSettings 
	});
</script>