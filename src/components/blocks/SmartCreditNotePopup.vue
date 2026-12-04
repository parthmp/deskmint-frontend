<template>
	<Popup header="About smart credit notes" :blocker="false" :close_outside="true" :show_popup="show_popup" @closed="show_popup = false">
		<div class="mt-3">
			<ul class="list-disc ml-4">
				<li class="p-2">Smart credit notes are for when you refund an amount on an invoice; the system will generate a credit note automatically, proportionally across all invoice items.</li>
				<li class="p-2">Choose smart credit notes if you do not need granular control over which items should appear in credit notes when you refund.</li>
				<li class="p-2">Disable smart credit notes for the invoice if you want granular control over credit notes—for example, showing only one item in a credit note instead of all items.</li>
			</ul>
		</div>
	</Popup>
</template>
<script lang="ts" setup>

import Popup from '../UI/Popup.vue';


const show_popup = defineModel<boolean>();

</script>