<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Disabled">
                <n-switch v-model="binds.disabled">Disable file upload</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-input-file v-model="form.values" v-bind="binds" :multiple="true" />
                <code>{{ (form.values || []).map((file) => file.name) }}</code>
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
                size: 'md', disabled: false,
            },
            form: {
                values: [],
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