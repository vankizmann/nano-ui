<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Type">
                <n-select v-model="binds.type" :options="types" />
            </n-form-item>
            <n-form-item label="Icon">
                <n-select v-model="binds.icon" placeholder="Icon" :clearable="true" :options="icons" />
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-button type="primary" @click="open">Show alert</n-button>
            </div>
        </div>
    </n-form>
</template>

<script>
// The imported lists are shared demo data, listed on the "Demo data" page of the guide.
import { Types, Icons } from "@demo-data";

export default {

    data()
    {
        return {
            binds: {
                type: 'info', icon: 'fa fa-star',
            },
        };
    },

    computed: {

        types()
        {
            return Types;
        },

        icons()
        {
            return Icons;
        },

    },

    methods: {

        open()
        {
            const options = {
                text: 'You have a new message.', icon: this.binds.icon,
            };

            this.Alert.make(options, this.binds.type);
        },

    },

};
</script>