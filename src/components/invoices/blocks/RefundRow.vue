<template>
	<div class="mt-5">
		<div class="lg:grid lg:grid-cols-12 gap-5">
			<div class="lg:col-span-1 flex items-center">#{{ model_data?.value }}</div>
			<div class="lg:col-span-4 flex items-center">{{ model_data?.text }}</div>
			<div class="lg:col-span-7">
				<div class="flex w-full items-center gap-5">
					<div class="flex-1 min-w-0">
						<InputNumber placeholder="Enter the refund amount" v-model="model_data.meta.filled_amount" step="0.01" class="w-full" />
					</div>
					<div class="shrink-0">
						<IconTrash class="text-red-500! cursor-pointer" @click="remove()" />
					</div>
				</div>
			</div>
		</div>
	</div>
</template>
<script lang="ts" setup>

import InputNumber from '../../inputs/InputNumber.vue';
import { IconTrash } from '@tabler/icons-vue';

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

const model_data = defineModel<rowObj>();
const emit = defineEmits(['remove']);

const remove = () => {
	emit('remove', model_data?.value?.value);
}

</script>