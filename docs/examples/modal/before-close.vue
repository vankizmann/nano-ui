<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-button type="primary">Open terms</n-button>
                <n-modal ref="modal" v-bind="binds" width="480px" :before-close="beforeClose" @open="form.accepted = false">
                    <template #header>
                        <h3>Terms of use</h3>
                    </template>
                    <template #default>
                        <div style="padding: 16px 20px">
                            <p style="margin-bottom: 20px;">This modal stays open until the terms are accepted. The button, a click on the backdrop and ESC all ask the same check.</p>
                            <n-checkbox v-model="form.accepted">I accept the terms</n-checkbox>
                        </div>
                    </template>
                    <template #footer>
                        <div class="demo-row" style="justify-content: flex-end">
                            <n-button @click="$refs.modal.close()">Close</n-button>
                        </div>
                    </template>
                </n-modal>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md',
            },
            form: {
                accepted: false,
            },
        };
    },

    computed: {

        sizes()
        {
            return Sizes;
        },

    },

    methods: {

        beforeClose()
        {
            if ( ! this.form.accepted ) {
                this.Notify.make('Accept the terms to close the modal.', 'warning');
            }

            return this.form.accepted;
        },

    },

};
</script>