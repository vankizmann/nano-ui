<template>
    <n-form>
        <div class="demo-options">
            <n-form-item label="Size">
                <n-select v-model="binds.size" :options="sizes" />
            </n-form-item>
            <n-form-item label="Disabled">
                <n-switch v-model="binds.disabled">Activate disable state</n-switch>
            </n-form-item>
        </div>
        <div class="demo-display">
            <div class="demo-row">
                <n-button v-bind="binds" :square="true" icon="fa fa-search" type="primary">Primary</n-button>
                <n-button v-bind="binds" :square="true" icon="fa fa-envelope" type="secondary">Secondary</n-button>
                <n-button v-bind="binds" :square="true" icon="fa fa-check" type="success">Success</n-button>
                <n-button v-bind="binds" :square="true" icon="fa fa-star" type="warning">Warning</n-button>
                <n-button v-bind="binds" :square="true" icon="fa fa-trash" type="danger">Danger</n-button>
                <n-button v-bind="binds" :square="true" icon="fa fa-user" type="info">Info</n-button>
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