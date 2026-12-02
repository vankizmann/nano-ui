<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Type">
                <n-select v-model="binds.type" :options="types" />
            </n-form-item>
            <n-form-item label="Disabled">
                <n-switch v-model="binds.disabled">Disable textarea</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <div class="demo-grow">
                    <n-textarea v-model="form.value" v-bind="binds" placeholder="Enter your text here..." />
                </div>
            </div>
            <h3>Value</h3>
            <code>{{ JSON.stringify(form.value) }}</code>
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
                size: 'md', type: 'primary', disabled: false,
            },
            form: {
                value: '',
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

};
</script>