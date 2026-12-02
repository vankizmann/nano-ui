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
            <h3>Basic paginator</h3>
            <n-paginator v-model:page="binds.page" v-model:limit="binds.limit" :total="binds.total" :size="binds.size" :type="binds.type" />
        </div>
        <div class="demo-display">
            <h3>Custom layout</h3>
            <n-paginator v-model:page="binds.page" v-model:limit="binds.limit" :total="binds.total" :size="binds.size" :type="binds.type" :layout="['foobar', 'pages', 'spacer', 'count']">
                <template #foobar>
                    <div style="padding: 10px;">Foobar</div>
                </template>
            </n-paginator>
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
                size: 'md', type: 'primary', page: 1, limit: 25, total: 250,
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