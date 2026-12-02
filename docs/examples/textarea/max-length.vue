<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Max length">
                <n-input-number v-model="binds.maxLength" :min="0" />
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <div class="demo-grow">
                    <n-textarea v-model="form.value" v-bind="binds" placeholder="Enter up to 20 characters..." />
                </div>
            </div>
            <h3>Value</h3>
            <code>{{ JSON.stringify(form.value) }}</code>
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
                size: 'md', maxLength: 20,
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

    },

};
</script>