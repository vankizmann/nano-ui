<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Type">
                <n-select v-model="binds.type" :options="types" />
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-button type="primary" @click="confirm">Leave page</n-button>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Sizes, Types } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                size: 'md', type: 'warning',
            },
        };
    },

    computed: {

        sizes()
        {
            return Sizes;
        },

        types()
        {
            return Types;
        },

    },

    methods: {

        confirm()
        {
            const options = {
                text: 'You have unsaved changes. Leave this page?',
                size: this.binds.size,
                cancelText: 'Stay',
                confirmText: 'Leave',
            };

            this.Confirm.make(options, this.binds.type)
                .then(() => this.Notify.make('You left the page.', 'success'))
                .catch(() => this.Notify.make('You stayed on the page.', 'info'));
        },

    },

};
</script>